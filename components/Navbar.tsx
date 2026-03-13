'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    const token = localStorage.getItem('auth_token');
    setIsLoggedIn(!!token);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    router.push('/login');
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-lg font-serif text-white">✈</span>
            </div>
            <span className="font-serif text-xl font-bold text-primary hidden sm:inline">
              TravelBook
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium hover:text-primary transition">
              Home
            </Link>
            <Link href="/destinations" className="text-sm font-medium hover:text-primary transition">
              Destinations
            </Link>
            <Link href="/packages" className="text-sm font-medium hover:text-primary transition">
              Packages
            </Link>
            <Link href="/#about" className="text-sm font-medium hover:text-primary transition">
              About
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="btn-outline py-2 px-4"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-primary py-2 px-4"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn-outline py-2 px-4"
                >
                  Sign In
                </Link>
                <Link
                  href="/login"
                  className="btn-primary py-2 px-4"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <div className="w-6 h-0.5 bg-foreground transition-transform"></div>
            <div className="w-6 h-0.5 bg-foreground transition-transform"></div>
            <div className="w-6 h-0.5 bg-foreground transition-transform"></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-border py-4 space-y-3">
            <Link href="/" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Home
            </Link>
            <Link href="/destinations" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Destinations
            </Link>
            <Link href="/packages" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Packages
            </Link>
            <Link href="/#about" className="block px-4 py-2 hover:bg-muted rounded-lg">
              About
            </Link>
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="block px-4 py-2 bg-primary/10 text-primary rounded-lg">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 bg-destructive/10 text-destructive rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block px-4 py-2 border border-primary text-primary rounded-lg">
                  Sign In
                </Link>
                <Link href="/login" className="block px-4 py-2 bg-primary text-primary-foreground rounded-lg">
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
