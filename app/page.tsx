import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Why Choose TravelBook?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We make travel planning simple, secure, and unforgettable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '🔒',
              title: 'Secure Payments',
              description: 'Industry-leading encryption and fraud protection for all transactions',
            },
            {
              icon: '📱',
              title: 'Phone Verification',
              description: 'Quick and easy OTP authentication for account security',
            },
            {
              icon: '🌍',
              title: 'Global Destinations',
              description: 'Access to 500+ hand-picked destinations worldwide',
            },
            {
              icon: '💬',
              title: '24/7 Support',
              description: 'Round-the-clock customer support in multiple languages',
            },
            {
              icon: '⭐',
              title: 'Verified Reviews',
              description: 'Read authentic reviews from real travelers',
            },
            {
              icon: '🎯',
              title: 'Best Prices',
              description: 'Price-match guarantee and exclusive deals for members',
            },
          ].map((feature, index) => (
            <div key={index} className="card p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="text-4xl">{feature.icon}</div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                About TravelBook
              </h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                Founded in 2020, TravelBook has revolutionized the way people plan and book their travels. Our platform combines cutting-edge technology with a passion for global exploration.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We partner with the world's best hotels, airlines, and tour operators to bring you exclusive deals and unforgettable experiences. Whether you're a budget traveler or looking for luxury escapes, we've got something for everyone.
              </p>
              <div className="flex gap-4">
                <button className="btn-primary">Learn More</button>
                <button className="btn-outline">Contact Us</button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-secondary/20 to-accent/20 rounded-2xl h-80 flex items-center justify-center text-6xl">
              🏖️
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold">
            Don't Miss Our Exclusive Deals
          </h2>
          <p className="text-xl text-primary-foreground/90">
            Subscribe to get the best travel offers delivered to your inbox
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">About Us</a></li>
                <li><a href="#" className="hover:underline">Careers</a></li>
                <li><a href="#" className="hover:underline">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Help Center</a></li>
                <li><a href="#" className="hover:underline">Contact Us</a></li>
                <li><a href="#" className="hover:underline">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                <li><a href="#" className="hover:underline">Terms of Service</a></li>
                <li><a href="#" className="hover:underline">Cookies</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Facebook</a></li>
                <li><a href="#" className="hover:underline">Twitter</a></li>
                <li><a href="#" className="hover:underline">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8">
            <p className="text-center text-sm">
              © 2024 TravelBook. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
