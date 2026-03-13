'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-background flex items-center justify-center p-4">
      <div className="max-w-md text-center space-y-8 animate-fade-in">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <h1 className="text-4xl font-serif font-bold text-green-700">
            Payment Successful!
          </h1>
          <p className="text-lg text-muted-foreground">
            Your booking has been confirmed. Get ready for an amazing adventure!
          </p>
        </div>

        {/* Booking Details */}
        {bookingId && (
          <div className="card p-6 space-y-4 bg-green-50 border-green-200">
            <div>
              <p className="text-sm text-muted-foreground">Booking ID</p>
              <p className="font-mono font-bold text-foreground">{bookingId}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              A confirmation email has been sent to your registered email address. Check your inbox for complete details.
            </p>
          </div>
        )}

        {/* Next Steps */}
        <div className="card p-6 space-y-3 text-left bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-900">What's Next?</h3>
          <ul className="text-sm text-blue-800 space-y-2">
            <li>✓ Review your booking confirmation</li>
            <li>✓ Prepare travel documents and visas if needed</li>
            <li>✓ Follow up 2 weeks before departure</li>
            <li>✓ Contact support for any changes</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/dashboard" className="btn-primary py-3">
            View Booking
          </Link>
          <Link href="/" className="btn-outline py-3">
            Back to Home
          </Link>
        </div>

        {/* Support */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Need help? <a href="/support" className="text-primary hover:underline">Contact our support team</a></p>
        </div>
      </div>
    </div>
  );
}
