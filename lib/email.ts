import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.warn('Email service not configured');
      return true;
    }

    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'noreply@travelbook.com',
      ...options,
    });

    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
}

export async function sendBookingConfirmationEmail(
  userEmail: string,
  userName: string,
  bookingDetails: {
    bookingId: string;
    packageName: string;
    startDate: string;
    endDate: string;
    totalPrice: number;
  }
): Promise<boolean> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #1b4d3e; color: white; padding: 20px; text-align: center;">
        <h1>Booking Confirmed</h1>
      </div>
      <div style="padding: 20px;">
        <p>Dear ${userName},</p>
        <p>Your booking has been confirmed! Here are your details:</p>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Booking ID:</strong> ${bookingDetails.bookingId}</p>
          <p><strong>Package:</strong> ${bookingDetails.packageName}</p>
          <p><strong>Check-in:</strong> ${bookingDetails.startDate}</p>
          <p><strong>Check-out:</strong> ${bookingDetails.endDate}</p>
          <p><strong>Total Price:</strong> $${bookingDetails.totalPrice.toFixed(2)}</p>
        </div>
        <p>You will receive a payment link shortly. Thank you for choosing TravelBook!</p>
        <p style="margin-top: 30px; color: #999; font-size: 12px;">
          This is an automated email. Please do not reply to this message.
        </p>
      </div>
    </div>
  `;

  return sendEmail({
    to: userEmail,
    subject: `Booking Confirmed - ${bookingDetails.bookingId}`,
    html,
  });
}

export async function sendPaymentSuccessEmail(
  userEmail: string,
  userName: string,
  paymentDetails: {
    transactionId: string;
    amount: number;
    bookingId: string;
  }
): Promise<boolean> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #2d7a5e; color: white; padding: 20px; text-align: center;">
        <h1>Payment Successful</h1>
      </div>
      <div style="padding: 20px;">
        <p>Dear ${userName},</p>
        <p>Your payment has been processed successfully!</p>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Transaction ID:</strong> ${paymentDetails.transactionId}</p>
          <p><strong>Amount:</strong> $${paymentDetails.amount.toFixed(2)}</p>
          <p><strong>Booking ID:</strong> ${paymentDetails.bookingId}</p>
        </div>
        <p>Your trip is now fully booked! Check your dashboard for more details.</p>
      </div>
    </div>
  `;

  return sendEmail({
    to: userEmail,
    subject: `Payment Confirmation - ${paymentDetails.transactionId}`,
    html,
  });
}
