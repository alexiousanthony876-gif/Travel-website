# TravelBook Setup Guide

Complete step-by-step guide to set up and run the TravelBook advanced travel booking platform.

## Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.local.example .env.local
# Edit .env.local with your credentials

# 3. Setup database
npx prisma migrate dev

# 4. Seed data (optional)
npm run seed

# 5. Start development
npm run dev
```

Visit http://localhost:3000

## Detailed Setup

### 1. Prerequisites Installation

#### Node.js
- Download: https://nodejs.org (v18 or higher)
- Verify: `node --version` and `npm --version`

#### PostgreSQL
- **Windows/Mac**: https://www.postgresql.org/download/
- **Linux**: `sudo apt-get install postgresql`
- **Docker**: `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password postgres`

Verify: `psql --version`

### 2. Clone Repository

```bash
git clone <your-repo-url>
cd travel-booking-platform
```

### 3. Install Dependencies

```bash
npm install
# or
pnpm install
yarn install
bun install
```

### 4. Configure Environment Variables

#### Create .env.local
```bash
cp .env.local.example .env.local
```

#### Edit with your credentials

**Database Setup**
```env
DATABASE_URL="postgresql://username:password@localhost:5432/travel_booking"
```

**Generate JWT Secret**
```bash
# Run in terminal to generate a secure key
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then add to .env.local:
```env
JWT_SECRET="<generated-secret>"
```

**Stripe Setup**
1. Go to https://stripe.com
2. Create free account
3. Get API keys from Dashboard > API keys
4. Add to .env.local:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

**Twilio Setup**
1. Go to https://twilio.com
2. Create account and verify phone
3. Get credentials from Console
4. Buy phone number (required for SMS)
5. Add to .env.local:
```env
TWILIO_ACCOUNT_SID="AC..."
TWILIO_AUTH_TOKEN="..."
TWILIO_PHONE_NUMBER="+1234567890"
```

**Email Setup (Gmail example)**
1. Enable 2FA: https://myaccount.google.com/security
2. Create App Password: https://myaccount.google.com/apppasswords
3. Add to .env.local:
```env
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="<app-password>"
SMTP_FROM="noreply@travelbook.com"
```

**App Configuration**
```env
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
ADMIN_EMAIL="admin@travelbook.com"
```

### 5. Database Setup

#### Create Database
```bash
# Using psql
psql -U postgres -c "CREATE DATABASE travel_booking;"

# Or using GUI (pgAdmin)
```

#### Run Migrations
```bash
# Create and apply migrations
npx prisma migrate dev

# Or push schema directly
npx prisma db push
```

#### View Database
```bash
# Open Prisma Studio
npx prisma studio
```

#### Seed Sample Data (Optional)
```bash
npm run seed

# This creates:
# - 4 destinations (Bali, Taj Mahal, Swiss Alps, Paris)
# - 4 travel packages
# - 2 test users with bookings
```

### 6. Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000

### 7. Test the Application

#### Test Phone OTP
1. Go to http://localhost:3000/login
2. Enter any phone number (e.g., +12125550123)
3. Click "Send OTP"
4. Check console for OTP code (or use Twilio credentials to send real SMS)
5. Enter OTP and login

**Note**: In development without Twilio configured, OTP is logged to console.

#### Test Payments (Stripe)
1. Login to your account
2. Go to Destinations → View Packages
3. Create a booking
4. Click "Complete Payment"
5. Use Stripe test card: `4242 4242 4242 4242`
6. Expiry: Any future date, CVC: Any 3 digits

Stripe test cards:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Requires auth: `4000 2500 0000 3155`

#### Test Admin Features
- Access `/admin/dashboard`
- View bookings, users, analytics
- Check admin logs

#### Test Notifications
- Make a booking and payment
- Check email for confirmation (if SMTP configured)
- Check SMS for OTP and notifications (if Twilio configured)

### 8. Verify Installation

Check all files exist:
```bash
# Core files
ls package.json next.config.js tsconfig.json tailwind.config.ts

# Directories
ls -d app lib components prisma scripts public

# Environment
cat .env.local | grep -E "DATABASE_URL|STRIPE|TWILIO"
```

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
psql $DATABASE_URL

# Recreate database
npx prisma migrate reset

# Verify URL format
# postgresql://user:password@host:port/database
```

### Migrations Failed
```bash
# View migration status
npx prisma migrate status

# Resolve conflicts
npx prisma migrate resolve --rolled-back "migration_name"

# Reset (dev only)
npx prisma migrate reset
```

### OTP Not Working
- Check Twilio credentials in .env.local
- Verify phone number format: +1234567890
- Check Twilio SMS balance/permissions

### Payments Not Processing
- Verify Stripe keys in .env.local
- Check webhook configuration
- Use Stripe test mode cards
- Check Stripe dashboard for errors

### Email Not Sending
- Verify SMTP credentials
- For Gmail: Use app-specific password, not regular password
- Check SMTP_PORT (587 for TLS, 465 for SSL)
- Verify email service isn't blocking

### Port Already in Use
```bash
# Use different port
PORT=3001 npm run dev

# Or kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Database commands
npx prisma migrate dev          # Create migration
npx prisma migrate deploy       # Deploy migrations
npx prisma db push              # Push schema changes
npx prisma studio               # Open data browser
npx prisma generate             # Generate Prisma client

# Seed database
npm run seed

# Reset database (dev only)
npx prisma migrate reset
```

## Project Structure

```
travel-booking-platform/
├── app/                           # Next.js app directory
│   ├── api/                       # API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── bookings/             # Booking endpoints
│   │   ├── destinations/         # Destination endpoints
│   │   ├── packages/             # Package endpoints
│   │   ├── payments/             # Payment endpoints
│   │   ├── reviews/              # Review endpoints
│   │   ├── notifications/        # Notification endpoints
│   │   ├── webhooks/             # Stripe webhook
│   │   └── admin/                # Admin endpoints
│   ├── (auth)/                    # Auth routes group
│   │   └── login/                # Login page
│   ├── dashboard/                 # User dashboard
│   ├── destinations/              # Destinations page
│   ├── packages/                  # Packages page
│   ├── payment/                   # Payment pages
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── components/                    # React components
│   ├── auth/                      # Auth components
│   │   ├── PhoneLogin.tsx        # Phone login form
│   │   └── OTPInput.tsx          # OTP input
│   ├── Navbar.tsx                 # Navigation
│   ├── HeroSection.tsx            # Hero section
│   └── ...other components
├── lib/                           # Utilities
│   ├── auth.ts                    # Auth helpers
│   ├── stripe.ts                  # Stripe service
│   ├── twilio.ts                  # Twilio service
│   ├── email.ts                   # Email service
│   ├── prisma.ts                  # Prisma client
│   └── ...other utilities
├── prisma/                        # Database
│   ├── schema.prisma              # Database schema
│   └── migrations/                # Migration files
├── scripts/                       # Utility scripts
│   └── seed-db.ts                 # Database seeding
├── public/                        # Static assets
├── .env.local.example             # Environment template
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── next.config.js                 # Next.js config
└── README.md                      # Documentation
```

## Production Deployment

### Pre-Deployment Checklist
- [ ] All environment variables configured
- [ ] Database migrations tested
- [ ] Stripe webhook configured
- [ ] Email service tested
- [ ] Twilio SMS tested
- [ ] Security review completed
- [ ] SSL certificate ready

### Deploy to Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in project settings
4. Configure PostgreSQL (Vercel Postgres or external)
5. Click Deploy
6. Configure Stripe webhook after deployment

### Post-Deployment
```bash
# Run migrations
npx prisma migrate deploy

# Seed data (if needed)
npm run seed

# Verify health
curl https://your-domain.com/api/health
```

### Monitor Production
- Check Vercel logs
- Monitor Stripe dashboard
- Check email delivery (Gmail, SendGrid)
- Monitor SMS usage (Twilio)
- Setup error tracking (Sentry)

## Support & Help

- Check troubleshooting section above
- Review API documentation in README.md
- Check Stripe docs: https://stripe.com/docs
- Check Twilio docs: https://twilio.com/docs
- Check Next.js docs: https://nextjs.org/docs

## Next Steps

1. Customize branding (colors, fonts)
2. Add more destinations and packages
3. Setup admin user account
4. Configure email templates
5. Setup analytics
6. Add more features (wishlists, chat, etc.)
7. Deploy to production

---

**Happy traveling! 🌍✈️**
