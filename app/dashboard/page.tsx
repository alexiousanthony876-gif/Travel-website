'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import Link from 'next/link';

interface Booking {
  id: string;
  status: string;
  totalPrice: number;
  startDate: string;
  endDate: string;
  numberOfPeople: number;
  package: {
    name: string;
    destination: {
      name: string;
      image: string;
    };
  };
  payment?: {
    status: string;
  };
}

interface User {
  id: string;
  phone: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImage?: string;
  isVerified: boolean;
  createdAt: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'profile'>('overview');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch user data from localStorage (would normally come from API)
        const token = localStorage.getItem('auth_token');
        if (!token) {
          window.location.href = '/login';
          return;
        }

        // Fetch bookings
        const bookingsRes = await fetch('/api/bookings', {
          headers: {
            'Cookie': `auth_token=${token}`,
          },
        });

        if (bookingsRes.ok) {
          const data = await bookingsRes.json();
          setBookings(data.data || []);
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-muted-foreground">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold mb-2">Your Dashboard</h1>
          <p className="text-muted-foreground">Manage your bookings and profile</p>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-border mb-8 flex gap-4">
          {(['overview', 'bookings', 'profile'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium border-b-2 transition-colors capitalize ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Bookings', value: bookings.length, icon: '📅' },
                {
                  label: 'Completed Trips',
                  value: bookings.filter((b) => b.status === 'COMPLETED').length,
                  icon: '✅',
                },
                {
                  label: 'Upcoming Trips',
                  value: bookings.filter((b) => b.status === 'CONFIRMED').length,
                  icon: '🚀',
                },
                {
                  label: 'Total Spent',
                  value: `$${bookings.reduce((sum, b) => sum + Number(b.totalPrice), 0).toFixed(2)}`,
                  icon: '💰',
                },
              ].map((stat, index) => (
                <div key={index} className="card p-6 space-y-2">
                  <div className="text-2xl">{stat.icon}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Bookings */}
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Recent Bookings</h3>
              {bookings.length === 0 ? (
                <div className="card p-8 text-center space-y-4">
                  <p className="text-lg text-muted-foreground">No bookings yet</p>
                  <Link href="/packages" className="btn-primary inline-block">
                    Browse Packages
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.slice(0, 3).map((booking) => (
                    <div key={booking.id} className="card p-6 flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">{booking.package.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {booking.package.destination.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(booking.startDate).toLocaleDateString()} -{' '}
                          {new Date(booking.endDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right space-y-2">
                        <span
                          className={`badge ${
                            booking.status === 'CONFIRMED'
                              ? 'badge-success'
                              : 'badge-primary'
                          }`}
                        >
                          {booking.status}
                        </span>
                        <p className="font-semibold">${booking.totalPrice}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold">All Bookings</h3>
            {bookings.length === 0 ? (
              <div className="card p-8 text-center space-y-4">
                <p className="text-lg text-muted-foreground">No bookings yet</p>
                <Link href="/packages" className="btn-primary inline-block">
                  Start Booking
                </Link>
              </div>
            ) : (
              <div className="grid gap-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="card p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg">{booking.package.name}</h4>
                        <p className="text-muted-foreground">
                          {booking.package.destination.name}
                        </p>
                      </div>
                      <span
                        className={`badge text-sm ${
                          booking.status === 'CONFIRMED'
                            ? 'badge-success'
                            : booking.status === 'PENDING'
                            ? 'bg-yellow-50 text-yellow-700'
                            : 'badge-primary'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Start Date</p>
                        <p className="font-medium">
                          {new Date(booking.startDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">End Date</p>
                        <p className="font-medium">
                          {new Date(booking.endDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Travelers</p>
                        <p className="font-medium">{booking.numberOfPeople}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total Price</p>
                        <p className="font-medium">${booking.totalPrice}</p>
                      </div>
                    </div>
                    {booking.status === 'PENDING' && (
                      <div className="flex gap-2">
                        <Link
                          href={`/bookings/${booking.id}/pay`}
                          className="btn-primary py-2 px-4"
                        >
                          Complete Payment
                        </Link>
                      </div>
                    )}
                    {booking.status === 'CONFIRMED' && (
                      <Link
                        href={`/bookings/${booking.id}`}
                        className="btn-outline py-2 px-4 inline-block"
                      >
                        View Details
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold">Profile Settings</h3>
            <div className="card p-8 max-w-2xl space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input
                  type="tel"
                  disabled
                  className="input-field bg-muted"
                  defaultValue={user?.phone || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="input-field"
                  defaultValue={user?.email || ''}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    className="input-field"
                    defaultValue={user?.firstName || ''}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    className="input-field"
                    defaultValue={user?.lastName || ''}
                  />
                </div>
              </div>
              <button className="btn-primary">Save Changes</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
