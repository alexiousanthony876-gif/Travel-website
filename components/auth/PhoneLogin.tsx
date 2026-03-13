'use client';

import { useState } from 'react';
import { OTPInput } from './OTPInput';

type LoginStep = 'phone' | 'otp' | 'success';

interface PhoneLoginProps {
  onLoginSuccess?: (userData: any) => void;
}

export function PhoneLogin({ onLoginSuccess }: PhoneLoginProps) {
  const [step, setStep] = useState<LoginStep>('phone');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(0);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to send OTP');
        return;
      }

      setUserId(data.userId);
      setStep('otp');
      setTimeRemaining(data.expiresIn);

      // Start countdown timer
      const interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code: otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to verify OTP');
        setIsLoading(false);
        return;
      }

      // Store token in localStorage
      localStorage.setItem('auth_token', data.token);
      setStep('success');

      if (onLoginSuccess) {
        onLoginSuccess(data.user);
      }

      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2000);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
      setIsLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {step === 'phone' && (
        <form onSubmit={handleSendOTP} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              disabled={isLoading}
              className="input-field"
              required
            />
            <p className="text-xs text-muted-foreground mt-2">
              We'll send you an OTP to verify your number
            </p>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary disabled:opacity-50"
          >
            {isLoading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>
      )}

      {step === 'otp' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Enter OTP</h3>
            <p className="text-sm text-muted-foreground mb-4">
              We've sent a 6-digit code to {phone}
            </p>

            <OTPInput
              length={6}
              onComplete={handleVerifyOTP}
              isLoading={isLoading}
            />

            <p className="text-center text-sm text-muted-foreground mt-4">
              {timeRemaining > 0 ? (
                <>Expires in {formatTime(timeRemaining)}</>
              ) : (
                <>OTP expired</>
              )}
            </p>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
              {error}
            </div>
          )}

          <button
            onClick={() => {
              setStep('phone');
              setError('');
            }}
            disabled={isLoading}
            className="w-full btn-outline disabled:opacity-50"
          >
            Back
          </button>
        </div>
      )}

      {step === 'success' && (
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-lg font-semibold">Login Successful!</p>
          <p className="text-sm text-muted-foreground">Redirecting to dashboard...</p>
        </div>
      )}
    </div>
  );
}
