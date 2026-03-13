import type { Metadata, Viewport } from 'next';
import { Lora, Inter } from 'next/font/google';
import './globals.css';

const geistSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const geistSerif = Lora({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'TravelBook - Adventure Awaits',
  description: 'Book your perfect travel experience with secure payments and 24/7 support',
  keywords: 'travel, booking, tourism, destinations, packages',
  openGraph: {
    title: 'TravelBook - Adventure Awaits',
    description: 'Book your perfect travel experience',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#1b4d3e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistSerif.variable}`}>
        {children}
      </body>
    </html>
  );
}
