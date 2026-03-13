import { PhoneLogin } from '@/components/auth/PhoneLogin';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-xl font-serif text-white">✈</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-foreground">TravelBook</h1>
          </div>
          <p className="text-muted-foreground">Start your adventure today</p>
        </div>

        {/* Login Card */}
        <div className="card p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-2">Welcome Back</h2>
            <p className="text-sm text-muted-foreground">
              Sign in with your phone number to continue
            </p>
          </div>

          <PhoneLogin />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-muted-foreground">
                or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="btn-outline py-2">
              <span className="flex items-center justify-center gap-2">
                <span>🔐</span> Email
              </span>
            </button>
            <button className="btn-outline py-2">
              <span className="flex items-center justify-center gap-2">
                <span>👤</span> Guest
              </span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          By continuing, you agree to our{' '}
          <a href="#" className="text-primary hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-primary hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}
