import { prisma } from '../lib/prisma';

async function main() {
  console.log('Seeding database...');

  // Clear existing data
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.oTP.deleteMany();
  await prisma.package.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.user.deleteMany();
  await prisma.adminLog.deleteMany();

  // Create sample destinations
  const destinations = await Promise.all([
    prisma.destination.create({
      data: {
        name: 'Bali Beach Paradise',
        description: 'Experience the stunning beaches and rich culture of Bali. Explore ancient temples, lush rice terraces, and vibrant nightlife.',
        country: 'Indonesia',
        city: 'Bali',
        image: 'https://images.unsplash.com/photo-1537225228614-b504c3eab385?w=500',
        rating: 4.8,
        price: 1500,
        duration: 7,
        bestTime: 'April - October',
        highlights: ['Beaches', 'Temples', 'Culture', 'Shopping'],
      },
    }),
    prisma.destination.create({
      data: {
        name: 'Taj Mahal Wonder',
        description: 'Discover the iconic Taj Mahal and explore the rich history of India. Visit historic monuments and experience local culture.',
        country: 'India',
        city: 'Agra',
        image: 'https://images.unsplash.com/photo-1562883676-8c6fbf063613?w=500',
        rating: 4.9,
        price: 1200,
        duration: 5,
        bestTime: 'October - March',
        highlights: ['Monument', 'History', 'Culture', 'Gardens'],
      },
    }),
    prisma.destination.create({
      data: {
        name: 'Swiss Alps Adventure',
        description: 'Explore the majestic Swiss Alps with stunning mountain views, hiking trails, and charming villages.',
        country: 'Switzerland',
        city: 'Interlaken',
        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=500',
        rating: 4.7,
        price: 2500,
        duration: 8,
        bestTime: 'June - September',
        highlights: ['Mountains', 'Hiking', 'Views', 'Adventure'],
      },
    }),
    prisma.destination.create({
      data: {
        name: 'Paris Romance',
        description: 'Fall in love with the City of Light. Explore iconic landmarks, world-class museums, and charming cafes.',
        country: 'France',
        city: 'Paris',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500',
        rating: 4.6,
        price: 1800,
        duration: 5,
        bestTime: 'April - June',
        highlights: ['Landmarks', 'Art', 'Cuisine', 'Culture'],
      },
    }),
  ]);

  console.log(`Created ${destinations.length} destinations`);

  // Create sample packages
  const packages = await Promise.all([
    prisma.package.create({
      data: {
        name: 'Bali Beach Escape',
        description: 'Relax on pristine beaches, enjoy water sports, and explore local culture',
        destinationId: destinations[0].id,
        price: 1500,
        discount: 5,
        duration: 7,
        maxPeople: 20,
        image: 'https://images.unsplash.com/photo-1537225228614-b504c3eab385?w=500',
        itinerary:
          'Day 1: Arrival | Day 2-4: Beach Activities | Day 5-6: Temple Tours | Day 7: Departure',
        inclusions: ['Accommodation', 'Breakfast', 'Airport Transfer', 'Guide'],
        exclusions: ['Flights', 'Travel Insurance', 'Personal Expenses'],
      },
    }),
    prisma.package.create({
      data: {
        name: 'Taj Mahal Express',
        description: 'Quick tour of the Taj Mahal and historic Agra city',
        destinationId: destinations[1].id,
        price: 1200,
        discount: 10,
        duration: 5,
        maxPeople: 15,
        image: 'https://images.unsplash.com/photo-1562883676-8c6fbf063613?w=500',
        itinerary: 'Day 1: Arrival | Day 2: Taj Mahal | Day 3: Agra Fort | Day 4-5: Leisure',
        inclusions: ['Accommodation', 'Meals', 'Guide', 'Entry Fees'],
        exclusions: ['Flights', 'Activities', 'Shopping'],
      },
    }),
    prisma.package.create({
      data: {
        name: 'Alpine Adventure',
        description: 'Mountain hiking and scenic cable car rides in the Swiss Alps',
        destinationId: destinations[2].id,
        price: 2500,
        discount: 8,
        duration: 8,
        maxPeople: 12,
        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=500',
        itinerary:
          'Days 1-8: Hiking, Cable Cars, Mountain Tours, Village Exploration',
        inclusions: ['Accommodation', 'Equipment', 'Guide', 'Meals'],
        exclusions: ['Transport', 'Insurance', 'Personal Gear'],
      },
    }),
    prisma.package.create({
      data: {
        name: 'Parisian Dream',
        description: 'Experience the best of Paris with museum tours and evening Seine cruises',
        destinationId: destinations[3].id,
        price: 1800,
        discount: 12,
        duration: 5,
        maxPeople: 25,
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500',
        itinerary:
          'Day 1: Arrival | Days 2-4: Museum Tours, Landmarks | Day 5: Departure',
        inclusions: ['Hotel', 'Breakfast', 'Museum Passes', 'Guide'],
        exclusions: ['Flights', 'Dinner', 'Extra Activities'],
      },
    }),
  ]);

  console.log(`Created ${packages.length} packages`);

  // Create sample users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        phone: '+12125550123',
        email: 'john@example.com',
        firstName: 'John',
        lastName: 'Doe',
        isVerified: true,
        lastLoginAt: new Date(),
      },
    }),
    prisma.user.create({
      data: {
        phone: '+12125550456',
        email: 'jane@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        isVerified: true,
        lastLoginAt: new Date(),
      },
    }),
  ]);

  console.log(`Created ${users.length} users`);

  // Create sample bookings
  const bookings = await Promise.all([
    prisma.booking.create({
      data: {
        userId: users[0].id,
        packageId: packages[0].id,
        startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        endDate: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000), // 37 days from now
        numberOfPeople: 2,
        totalPrice: 3000,
        status: 'CONFIRMED',
      },
    }),
    prisma.booking.create({
      data: {
        userId: users[1].id,
        packageId: packages[1].id,
        startDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000),
        numberOfPeople: 3,
        totalPrice: 3600,
        status: 'PENDING',
      },
    }),
  ]);

  console.log(`Created ${bookings.length} bookings`);

  // Create sample reviews
  await Promise.all([
    prisma.review.create({
      data: {
        userId: users[0].id,
        packageId: packages[0].id,
        destinationId: destinations[0].id,
        rating: 5,
        title: 'Amazing Bali Experience',
        comment: 'The trip was absolutely fantastic! Great service, beautiful scenery, and wonderful guides.',
        helpful: 45,
      },
    }),
    prisma.review.create({
      data: {
        userId: users[1].id,
        packageId: packages[1].id,
        destinationId: destinations[1].id,
        rating: 4,
        title: 'Taj Mahal was breathtaking',
        comment: 'A must-see destination. The guide was knowledgeable and the accommodation was comfortable.',
        helpful: 32,
      },
    }),
  ]);

  console.log('Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
