# TravelBook - Advanced Travel Booking Platform

An enterprise-grade travel and tourism booking platform built with Next.js 16, TypeScript, PostgreSQL, and Stripe payments. Features phone OTP authentication, admin dashboard, reviews system, and real-time notifications.

## 🌟 Features

### Core Features
- **Phone OTP Authentication**: Secure login with Twilio SMS integration (6-digit OTP, 10-minute expiry)
- **Stripe Payment Integration**: PCI-compliant payment processing with webhook support
- **Booking Management**: Complete booking system with status tracking (PENDING → CONFIRMED → COMPLETED)
- **Destinations & Packages**: Curated travel destinations and customizable travel packages
- **User Dashboard**: View bookings, manage profile, track spending history
- **Payment Processing**: Stripe checkout sessions, payment status tracking, refunds

### Advanced Features
- **Admin Dashboard**: Analytics, booking management, user management, activity logs
- **Reviews & Ratings**: User reviews (1-5 stars) with helpful votes system
- **Real-time Notifications**: Email and SMS notifications for bookings, payments, and trip reminders
- **Multi-language Support**: i18n support for multiple languages
- **Booking History**: Complete history tracking of past and upcoming trips
- **Security**: Password hashing, JWT tokens, HTTP-only cookies, CORS protection

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5.3
- **Database**: PostgreSQL 14+ with Prisma ORM
- **Authentication**: JWT tokens with HTTP-only cookies
- **Payments**: Stripe API
- **OTP/SMS**: Twilio
- **Email**: Nodemailer
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Custom components + shadcn/ui patterns
- **State Management**: Zustand, SWR

## 📋 Prerequisites

- Node.js 18+ and npm/pnpm/yarn
- PostgreSQL 14+ (local or cloud)
- Stripe account (https://stripe.com)
- Twilio account (https://twilio.com)
- SMTP email service (Gmail, SendGrid, etc.)

## 🔐 Environment Variables

Create a `.env.local` file based on `.env.local.example`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/travel_booking"

# JWT Secret (minimum 32 characters)
JWT_SECRET="your-secret-key-here-minimum-32-characters-long"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_key"
STRIPE_SECRET_KEY="sk_test_your_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"

# Twilio
TWILIO_ACCOUNT_SID="your_account_sid"
TWILIO_AUTH_TOKEN="your_auth_token"
TWILIO_PHONE_NUMBER="+1234567890"

# Email Service
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="noreply@travelbook.com"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"

# Admin Email
ADMIN_EMAIL="admin@travelbook.com"
```

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd travel-booking-platform
```

### 2. Install dependencies
```bash
npm install
# or
pnpm install
```

### 3. Setup PostgreSQL Database
- Create a new PostgreSQL database
- Update DATABASE_URL in `.env.local`

### 4. Run database migrations
```bash
npx prisma migrate dev
# or
npx prisma db push
```

### 5. Seed sample data (optional)
```bash
npm run seed
# or
npx ts-node scripts/seed-db.ts
```

### 6. Start development server
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 📊 Database Schema

### Core Tables
- **Users**: User accounts with phone verification status
- **OTP**: One-time passwords with expiry and attempt tracking
- **Destinations**: Travel destinations with ratings
- **Packages**: Travel packages with pricing and availability
- **Bookings**: User bookings with status tracking
- **Payments**: Payment records with Stripe integration
- **Reviews**: User reviews and ratings (1-5 stars)
- **Notifications**: Email/SMS notifications queue
- **AdminLog**: Admin activity logging

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone number
- `POST /api/auth/verify-otp` - Verify OTP and get JWT token

### Destinations & Packages
- `GET /api/destinations` - List all destinations (paginated)
- `GET /api/packages` - List packages with filters
- `GET /api/packages?destinationId=id` - Packages for destination

### Bookings
- `GET /api/bookings` - List user's bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/{id}` - Get booking details
- `PATCH /api/bookings/{id}` - Update booking status

### Payments
- `POST /api/payments/create-checkout` - Create Stripe checkout
- `POST /api/webhooks/stripe` - Stripe webhook handler

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews?packageId=id` - Get package reviews

### Notifications
- `GET /api/notifications` - List user notifications
- `PATCH /api/notifications/{id}` - Mark as read

## 🔑 Authentication Flow

1. User enters phone number on login page
2. System generates 6-digit OTP
3. OTP sent via Twilio SMS
4. User enters OTP (max 5 attempts, 10-min expiry)
5. System verifies and creates JWT token
6. Token stored in HTTP-only cookie (7-day expiry)
7. User redirected to dashboard

## 💳 Payment Flow

1. User creates booking → PENDING status
2. User initiates payment
3. Stripe checkout session created
4. User completes payment on Stripe
5. Stripe webhook calls `/api/webhooks/stripe`
6. Payment status updated to COMPLETED
7. Booking status updated to CONFIRMED
8. Email & SMS confirmations sent
9. Notification created

## 🎨 Pages & Components

### Pages
- `/` - Home page with hero section
- `/login` - Phone OTP login
- `/dashboard` - User dashboard with bookings
- `/destinations` - Browse all destinations
- `/packages` - Browse travel packages
- `/bookings/{id}` - Booking details
- `/payment/success` - Payment confirmation
- `/payment/cancel` - Payment failure
- `/admin/dashboard` - Admin analytics

### Components
- `Navbar` - Navigation with auth state
- `HeroSection` - Landing page hero
- `OTPInput` - 6-digit OTP input
- `PhoneLogin` - Phone login form
- Various card and button components

## 📱 Features in Detail

### Phone OTP Authentication
- Secure 6-digit codes via Twilio
- 10-minute expiry
- Max 5 failed attempts
- Automatic cleanup of expired OTPs

### Stripe Integration
- Checkout sessions for bookings
- Webhook verification
- Payment intent tracking
- Automatic refund handling
- Email receipts

### Notifications
- Booking confirmations via email & SMS
- Payment success/failure alerts
- Trip reminders (email)
- Promotional notifications
- In-app notification center

### Reviews System
- 1-5 star ratings
- Text reviews with titles
- Helpful votes tracking
- User-generated content moderation

## 🚀 Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Connect repo to Vercel
3. Add environment variables
4. Vercel PostgreSQL setup:
   ```bash
   npx prisma migrate deploy
   ```
5. Deploy!

### Post-Deployment Checklist
- Configure Stripe webhook: `https://your-domain.com/api/webhooks/stripe`
- Test OTP with real phone number
- Test payment with Stripe test cards
- Monitor logs and errors
- Setup email provider for production

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT tokens (HS256, 7-day expiry)
- HTTP-only, secure cookies
- CSRF protection
- Input validation & sanitization
- SQL injection prevention (Prisma)
- Stripe webhook signature verification
- Rate limiting on OTP requests
- Admin log tracking

## 📈 Admin Features

- Dashboard with key metrics
- Booking management interface
- User management
- Review moderation
- Payment tracking
- Admin activity logs
- Export functionality

## 🐛 Troubleshooting

### OTP not sending
- Verify Twilio credentials
- Check Twilio SMS balance
- Ensure phone format: +1234567890

### Payment issues
- Verify Stripe keys in env
- Check webhook configuration
- Use Stripe test cards for testing

### Database errors
- Verify DATABASE_URL
- Ensure PostgreSQL running
- Run migrations: `npx prisma migrate deploy`

## 📦 Project Structure

```
├── app/
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── bookings/       # Booking endpoints
│   │   ├── payments/       # Payment endpoints
│   │   ├── webhooks/       # Stripe webhooks
│   │   └── notifications/  # Notification endpoints
│   ├── (auth)/             # Auth group
│   ├── dashboard/          # User dashboard
│   ├── payment/            # Payment pages
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/             # React components
│   ├── auth/              # Auth components
│   ├── Navbar.tsx         # Navigation
│   └── HeroSection.tsx    # Hero component
├── lib/                   # Utilities
│   ├── auth.ts           # Auth helpers
│   ├── stripe.ts         # Stripe service
│   ├── twilio.ts         # Twilio service
│   ├── email.ts          # Email service
│   └── prisma.ts         # Prisma client
├── prisma/
│   └── schema.prisma     # Database schema
├── scripts/
│   └── seed-db.ts        # Database seeding
└── public/               # Static assets
```

## 🔄 Development Workflow

### Creating API Endpoints
```typescript
// Follow the pattern in existing routes
import { verifyToken } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  if (!token) return NextResponse.json({}, { status: 401 });
  
  const payload = verifyToken(token);
  // Your logic
}
```

### Database Migrations
```bash
# Create migration
npx prisma migrate dev --name feature_name

# Deploy migrations
npx prisma migrate deploy

# Reset (dev only)
npx prisma migrate reset
```

### Testing
```bash
# Run dev server with test data
npm run dev

# Use Stripe test cards:
# 4242 4242 4242 4242 (success)
# 4000 0000 0000 0002 (decline)
```

## 📞 Support & Contact

For issues and questions:
1. Check troubleshooting section
2. Review API documentation
3. Contact support team
4. Open issue on GitHub

## 📄 License

MIT License - see LICENSE file for details

---

**TravelBook** - Making travel booking simple, secure, and unforgettable! ✈️
