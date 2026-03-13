'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import Link from 'next/link';

interface Destination {
  id: string;
  name: string;
  country: string;
  city: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  price: number;
  duration: number;
}

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchDestinations = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: '12',
          ...(search && { search }),
          ...(country && { country }),
        });

        const res = await fetch(`/api/destinations?${params}`);
        const data = await res.json();

        setDestinations(data.data || []);
        setTotal(data.pagination?.total || 0);
      } catch (error) {
        console.error('Failed to fetch destinations:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDestinations();
  }, [search, country, page]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold mb-2">Explore Destinations</h1>
          <p className="text-muted-foreground">
            Discover {total} amazing destinations around the world
          </p>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-8 space-y-4 md:space-y-0 md:flex md:gap-4 md:items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Search</label>
            <input
              type="text"
              placeholder="Search destinations..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="input-field w-full"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Country</label>
            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setPage(1);
              }}
              className="input-field w-full"
            >
              <option value="">All Countries</option>
              <option value="Indonesia">Indonesia</option>
              <option value="India">India</option>
              <option value="Switzerland">Switzerland</option>
              <option value="France">France</option>
              <option value="Thailand">Thailand</option>
              <option value="Japan">Japan</option>
            </select>
          </div>
          <button
            onClick={() => {
              setSearch('');
              setCountry('');
              setPage(1);
            }}
            className="btn-outline py-2 px-4"
          >
            Clear Filters
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center h-96">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-muted-foreground">Loading destinations...</p>
            </div>
          </div>
        )}

        {/* Destinations Grid */}
        {!isLoading && destinations.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {destinations.map((destination) => (
                <div key={destination.id} className="card overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Image */}
                  <div className="h-48 bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-4xl">
                    🌍
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{destination.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {destination.city}, {destination.country}
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {destination.description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-yellow-500">⭐</span>
                      <span className="font-semibold">{destination.rating.toFixed(1)}</span>
                      <span className="text-muted-foreground">
                        ({destination.reviewCount} reviews)
                      </span>
                    </div>

                    {/* Price & Duration */}
                    <div className="grid grid-cols-2 gap-4 py-4 border-t border-border">
                      <div>
                        <p className="text-xs text-muted-foreground">Starting from</p>
                        <p className="text-lg font-bold text-primary">
                          ${destination.price}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="text-lg font-bold">{destination.duration} days</p>
                      </div>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/packages?destinationId=${destination.id}`}
                      className="btn-primary w-full text-center py-2"
                    >
                      View Packages
                    </Link>
                  </div>
                </div>
              ))}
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
        {!isLoading && destinations.length === 0 && (
          <div className="card p-12 text-center space-y-4">
            <p className="text-lg text-muted-foreground">No destinations found</p>
            <button
              onClick={() => {
                setSearch('');
                setCountry('');
                setPage(1);
              }}
              className="btn-primary inline-block"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
