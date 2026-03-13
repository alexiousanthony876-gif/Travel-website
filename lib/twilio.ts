import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_PHONE_NUMBER;

let twilioClient: ReturnType<typeof twilio> | null = null;

function getTwilioClient() {
  if (!accountSid || !authToken) {
    console.warn('Twilio credentials not configured');
    return null;
  }

  if (!twilioClient) {
    twilioClient = twilio(accountSid, authToken);
  }

  return twilioClient;
}

export async function sendOTPSMS(phoneNumber: string, otp: string): Promise<boolean> {
  try {
    const client = getTwilioClient();
    if (!client || !fromNumber) {
      console.warn('Twilio not configured, skipping SMS');
      return true; // Return true for development
    }

    await client.messages.create({
      body: `Your TravelBook OTP is: ${otp}. Valid for 10 minutes. Do not share with anyone.`,
      from: fromNumber,
      to: phoneNumber,
    });

    return true;
  } catch (error) {
    console.error('Failed to send OTP SMS:', error);
    return false;
  }
}

export async function sendNotificationSMS(
  phoneNumber: string,
  message: string
): Promise<boolean> {
  try {
    const client = getTwilioClient();
    if (!client || !fromNumber) {
      console.warn('Twilio not configured, skipping SMS');
      return true;
    }

    await client.messages.create({
      body: message,
      from: fromNumber,
      to: phoneNumber,
    });

    return true;
  } catch (error) {
    console.error('Failed to send SMS:', error);
    return false;
  }
}
