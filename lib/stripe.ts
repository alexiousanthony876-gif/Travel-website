import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error('Missing STRIPE_SECRET_KEY environment variable');
}

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2024-04-10',
});

export async function createPaymentIntent(
  amount: number,
  currency: string = 'usd',
  metadata?: Record<string, string>
) {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      metadata,
    });

    return paymentIntent;
  } catch (error) {
    console.error('Failed to create payment intent:', error);
    throw error;
  }
}

export async function retrievePaymentIntent(paymentIntentId: string) {
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    return paymentIntent;
  } catch (error) {
    console.error('Failed to retrieve payment intent:', error);
    throw error;
  }
}

export async function createCheckoutSession(
  bookingDetails: {
    bookingId: string;
    packageName: string;
    amount: number;
    customerEmail: string;
    customerName: string;
  },
  successUrl: string,
  cancelUrl: string
) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: bookingDetails.packageName,
              metadata: {
                bookingId: bookingDetails.bookingId,
              },
            },
            unit_amount: Math.round(bookingDetails.amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      customer_email: bookingDetails.customerEmail,
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        bookingId: bookingDetails.bookingId,
      },
    });

    return session;
  } catch (error) {
    console.error('Failed to create checkout session:', error);
    throw error;
  }
}

export function constructWebhookEvent(
  body: string | Buffer,
  sig: string,
  webhookSecret: string
) {
  try {
    const event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
    return event;
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    throw error;
  }
}
