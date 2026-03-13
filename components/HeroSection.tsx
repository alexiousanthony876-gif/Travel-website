import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-primary via-primary/80 to-accent pt-20 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight">
                Discover Your Next Adventure
              </h1>
              <p className="text-xl text-primary-foreground/90 mt-6 leading-relaxed">
                Explore the world's most beautiful destinations. Book premium travel packages with secure payments and 24/7 support.
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-lg p-6 shadow-xl">
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    className="input-field bg-background text-foreground"
                  />
                  <input
                    type="date"
                    className="input-field bg-background text-foreground"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
                >
                  Search Packages
                </button>
              </form>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/destinations"
                className="px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-primary-foreground transition text-center"
              >
                Explore Destinations
              </Link>
              <Link
                href="/packages"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition text-center"
              >
                View All Packages
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl font-bold">500+</div>
                <p className="text-primary-foreground/80 text-sm">Destinations</p>
              </div>
              <div>
                <div className="text-3xl font-bold">50K+</div>
                <p className="text-primary-foreground/80 text-sm">Happy Travelers</p>
              </div>
              <div>
                <div className="text-3xl font-bold">100%</div>
                <p className="text-primary-foreground/80 text-sm">Secure Booking</p>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="hidden md:block relative h-screen/2">
            <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 to-accent/20 rounded-2xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center text-6xl">
                🌍
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
