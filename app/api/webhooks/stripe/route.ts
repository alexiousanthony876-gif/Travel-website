import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { constructWebhookEvent } from '@/lib/stripe';
import { sendPaymentSuccessEmail, sendEmail } from '@/lib/email';
import { sendNotificationSMS } from '@/lib/twilio';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(request: NextRequest) {
  try {
    if (!webhookSecret) {
      console.warn('Stripe webhook secret not configured');
      return NextResponse.json(
        { error: 'Webhook secret not configured' },
        { status: 500 }
      );
    }

    const body = await request.text();
    const signature = request.headers.get('stripe-signature') || '';

    let event;

    try {
      event = constructWebhookEvent(body, signature, webhookSecret);
    } catch (error) {
      console.error('Webhook signature verification failed:', error);
      return NextResponse.json(
        { error: 'Webhook signature verification failed' },
        { status: 400 }
      );
    }

    // Handle different event types
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentIntentSucceeded(event.data.object);
        break;

      case 'payment_intent.payment_failed':
        await handlePaymentIntentFailed(event.data.object);
        break;

      case 'charge.refunded':
        await handleChargeRefunded(event.data.object);
        break;
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

async function handlePaymentIntentSucceeded(paymentIntent: any) {
  const sessionId = paymentIntent.id;

  // Find payment by Stripe payment ID
  const payment = await prisma.payment.findUnique({
    where: { stripePaymentId: sessionId },
    include: {
      booking: {
        include: {
          user: true,
          package: true,
        },
      },
    },
  });

  if (!payment) {
    console.log('Payment record not found for session:', sessionId);
    return;
  }

  // Update payment status
  await prisma.payment.update({
    where: { id: payment.id },
    data: {
      status: 'COMPLETED',
      transactionId: paymentIntent.charges?.data?.[0]?.id,
    },
  });

  // Update booking status
  await prisma.booking.update({
    where: { id: payment.bookingId },
    data: { status: 'CONFIRMED' },
  });

  // Send confirmation notifications
  const booking = payment.booking;
  const user = booking.user;

  if (user.email) {
    await sendPaymentSuccessEmail(user.email, user.firstName || 'Traveler', {
      transactionId: paymentIntent.charges?.data?.[0]?.id || sessionId,
      amount: Number(payment.amount),
      bookingId: payment.bookingId,
    });
  }

  if (user.phone) {
    await sendNotificationSMS(
      user.phone,
      `Your booking for ${booking.package.name} is confirmed! Trip starts on ${booking.startDate.toLocaleDateString()}. Booking ID: ${booking.id}`
    );
  }

  // Create notification
  await prisma.notification.create({
    data: {
      userId: user.id,
      bookingId: booking.id,
      type: 'PAYMENT_RECEIVED',
      title: 'Payment Received',
      message: `Your payment of $${payment.amount} has been received for ${booking.package.name}`,
      actionUrl: `/bookings/${booking.id}`,
    },
  });
}

async function handlePaymentIntentFailed(paymentIntent: any) {
  const sessionId = paymentIntent.id;

  // Find payment by Stripe payment ID
  const payment = await prisma.payment.findUnique({
    where: { stripePaymentId: sessionId },
    include: {
      booking: {
        include: {
          user: true,
          package: true,
        },
      },
    },
  });

  if (!payment) {
    return;
  }

  // Update payment status
  await prisma.payment.update({
    where: { id: payment.id },
    data: {
      status: 'FAILED',
      failureReason: paymentIntent.last_payment_error?.message,
    },
  });

  // Send failure notification
  const booking = payment.booking;
  const user = booking.user;

  if (user.email) {
    await sendEmail({
      to: user.email,
      subject: 'Payment Failed - Please Retry',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #dc2626; color: white; padding: 20px; text-align: center;">
            <h1>Payment Failed</h1>
          </div>
          <div style="padding: 20px;">
            <p>Dear ${user.firstName || 'Traveler'},</p>
            <p>Unfortunately, your payment for ${booking.package.name} could not be processed.</p>
            <p style="margin: 20px 0;"><strong>Reason:</strong> ${paymentIntent.last_payment_error?.message || 'Unknown error'}</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/bookings/${booking.id}/pay" style="display: inline-block; background-color: #1b4d3e; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Try Again</a>
          </div>
        </div>
      `,
    });
  }

  // Create notification
  await prisma.notification.create({
    data: {
      userId: user.id,
      bookingId: booking.id,
      type: 'SYSTEM',
      title: 'Payment Failed',
      message: `Payment failed for ${booking.package.name}. Please try again.`,
      actionUrl: `/bookings/${booking.id}/pay`,
    },
  });
}

async function handleChargeRefunded(charge: any) {
  const transactionId = charge.id;

  // Find payment by transaction ID
  const payment = await prisma.payment.findUnique({
    where: { transactionId },
    include: {
      booking: {
        include: {
          user: true,
        },
      },
    },
  });

  if (!payment) {
    return;
  }

  // Update payment status
  await prisma.payment.update({
    where: { id: payment.id },
    data: { status: 'REFUNDED' },
  });

  // Create notification
  const user = payment.booking.user;
  await prisma.notification.create({
    data: {
      userId: user.id,
      bookingId: payment.bookingId,
      type: 'SYSTEM',
      title: 'Refund Processed',
      message: `Your refund of $${payment.amount} has been processed and will appear in your account within 5-7 business days.`,
    },
  });
}
