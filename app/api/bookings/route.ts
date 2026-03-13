import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const body = await request.json();
    const { packageId, startDate, endDate, numberOfPeople, specialRequests } = body;

    if (!packageId || !startDate || !endDate || !numberOfPeople) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Fetch package details
    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });

    if (!pkg) {
      return NextResponse.json({ error: 'Package not found' }, { status: 404 });
    }

    // Check availability
    if (numberOfPeople > pkg.maxPeople - pkg.currentBookings) {
      return NextResponse.json(
        { error: 'Not enough availability' },
        { status: 400 }
      );
    }

    // Calculate total price
    const totalPrice = new Decimal(pkg.price)
      .mul(numberOfPeople)
      .minus(new Decimal(pkg.discount || 0).mul(numberOfPeople));

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId: payload.userId,
        packageId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        numberOfPeople,
        totalPrice,
        specialRequests: specialRequests || undefined,
      },
      include: {
        package: {
          include: { destination: true },
        },
        user: true,
      },
    });

    // Increment current bookings count
    await prisma.package.update({
      where: { id: packageId },
      data: { currentBookings: { increment: numberOfPeople } },
    });

    // Create notification
    await prisma.notification.create({
      data: {
        userId: payload.userId,
        bookingId: booking.id,
        type: 'BOOKING_CONFIRMED',
        title: 'Booking Created',
        message: `Your booking for ${booking.package.name} has been created. Please proceed to payment.`,
        actionUrl: `/bookings/${booking.id}`,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: booking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const bookings = await prisma.booking.findMany({
      where: { userId: payload.userId },
      include: {
        package: {
          include: { destination: true },
        },
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(
      {
        success: true,
        data: bookings,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// Import Decimal for calculation
import { Decimal } from '@prisma/client/runtime/library';
