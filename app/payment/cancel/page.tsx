'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function PaymentCancel() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('bookingId');

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-background flex items-center justify-center p-4">
      <div className="max-w-md text-center space-y-8 animate-fade-in">
        {/* Cancel Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <h1 className="text-4xl font-serif font-bold text-red-700">
            Payment Cancelled
          </h1>
          <p className="text-lg text-muted-foreground">
            Your payment has not been processed. Your booking is still pending.
          </p>
        </div>

        {/* Info */}
        <div className="card p-6 space-y-4 bg-red-50 border-red-200">
          <p className="text-sm text-red-800">
            Don't worry! Your booking reservation is saved and will be held for 24 hours. You can complete your payment anytime.
          </p>
          {bookingId && (
            <div>
              <p className="text-xs text-red-600 mb-2">Booking ID</p>
              <p className="font-mono font-bold text-foreground">{bookingId}</p>
            </div>
          )}
        </div>

        {/* Reasons */}
        <div className="card p-6 space-y-3 text-left">
          <h3 className="font-semibold">Why might this happen?</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Payment method declined</li>
            <li>• Insufficient funds</li>
            <li>• Session timeout</li>
            <li>• Technical issue</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          {bookingId && (
            <Link href={`/bookings/${bookingId}/pay`} className="btn-primary py-3">
              Try Payment Again
            </Link>
          )}
          <Link href="/dashboard" className="btn-outline py-3">
            Go to Dashboard
          </Link>
        </div>

        {/* Support */}
        <div className="text-center text-sm space-y-2">
          <p className="text-muted-foreground">Still having trouble?</p>
          <a href="/support" className="text-primary hover:underline">
            Contact our support team for assistance
          </a>
        </div>
      </div>
    </div>
  );
}
