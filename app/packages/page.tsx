'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import Link from 'next/link';

interface Package {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  discount: number;
  duration: number;
  maxPeople: number;
  currentBookings: number;
  destination: {
    id: string;
    name: string;
    country: string;
  };
}

export default function PackagesPage() {
  const searchParams = useSearchParams();
  const destinationId = searchParams.get('destinationId');

  const [packages, setPackages] = useState<Package[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchPackages = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: '12',
          ...(destinationId && { destinationId }),
        });

        const res = await fetch(`/api/packages?${params}`);
        const data = await res.json();

        setPackages(data.data || []);
        setTotal(data.pagination?.total || 0);
      } catch (error) {
        console.error('Failed to fetch packages:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPackages();
  }, [destinationId, page]);

  const calculateDiscountedPrice = (price: number, discount: number) => {
    return (price * (100 - discount)) / 100;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold mb-2">Travel Packages</h1>
          <p className="text-muted-foreground">
            {total > 0
              ? `Browse ${total} amazing travel packages`
              : 'No packages available'}
          </p>
          {destinationId && (
            <Link href="/destinations" className="text-primary hover:underline text-sm mt-2">
              ← Back to destinations
            </Link>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center h-96">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-muted-foreground">Loading packages...</p>
            </div>
          </div>
        )}

        {/* Packages Grid */}
        {!isLoading && packages.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {packages.map((pkg) => {
                const discountedPrice = calculateDiscountedPrice(
                  Number(pkg.price),
                  pkg.discount
                );
                const availability = pkg.maxPeople - pkg.currentBookings;

                return (
                  <div
                    key={pkg.id}
                    className="card overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                  >
                    {/* Image */}
                    <div className="h-48 bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-4xl">
                      📸
                    </div>

                    {/* Badge */}
                    {pkg.discount > 0 && (
                      <div className="absolute top-4 right-4">
                        <span className="badge badge-success text-sm">
                          {pkg.discount}% OFF
                        </span>
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-6 space-y-4 flex-1 flex flex-col">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{pkg.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {pkg.destination.name}, {pkg.destination.country}
                        </p>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
                        {pkg.description}
                      </p>

                      {/* Duration & People */}
                      <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-border">
                        <div>
                          <p className="text-xs text-muted-foreground">Duration</p>
                          <p className="font-semibold">{pkg.duration} days</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Availability</p>
                          <p className="font-semibold">
                            {availability > 0 ? `${availability} slots` : 'Full'}
                          </p>
                        </div>
                      </div>

                      {/* Pricing */}
                      <div className="space-y-1">
                        <div className="flex items-baseline gap-2">
                          {pkg.discount > 0 && (
                            <span className="text-sm text-muted-foreground line-through">
                              ${Number(pkg.price).toFixed(2)}
                            </span>
                          )}
                          <span className="text-2xl font-bold text-primary">
                            ${discountedPrice.toFixed(2)}
                          </span>
                          <span className="text-xs text-muted-foreground">per person</span>
                        </div>
                      </div>

                      {/* CTA */}
                      <Link
                        href={`/bookings/new?packageId=${pkg.id}`}
                        className="btn-primary w-full text-center py-2 mt-4"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {Math.ceil(total / 12) > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="btn-outline px-4 py-2 disabled:opacity-50"
                >
                  Previous
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: Math.ceil(total / 12) }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-lg font-medium transition ${
                        page === i + 1
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-border hover:bg-muted'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setPage(Math.min(Math.ceil(total / 12), page + 1))}
                  disabled={page === Math.ceil(total / 12)}
                  className="btn-outline px-4 py-2 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* No Results */}
        {!isLoading && packages.length === 0 && (
          <div className="card p-12 text-center space-y-4">
            <p className="text-lg text-muted-foreground">No packages found</p>
            {destinationId && (
              <Link href="/packages" className="btn-primary inline-block">
                View All Packages
              </Link>
            )}
            {!destinationId && (
              <Link href="/destinations" className="btn-primary inline-block">
                Explore Destinations
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
