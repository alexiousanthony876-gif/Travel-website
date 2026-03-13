# TravelBook API Reference

Complete API documentation for TravelBook platform.

---

## Authentication

### Send OTP

Send a 6-digit OTP to user's phone number.

**Endpoint**: `POST /api/auth/send-otp`

**Public**: Yes

**Request**:
```json
{
  "phone": "+12125550123"
}
```

**Response** (Success):
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "userId": "clp3z9qw5000008jq8n4z8q9q",
  "expiresIn": 600
}
```

**Errors**:
- `400` - Invalid phone number
- `500` - Failed to send OTP

---

### Verify OTP

Verify OTP code and get JWT token.

**Endpoint**: `POST /api/auth/verify-otp`

**Public**: Yes

**Request**:
```json
{
  "phone": "+12125550123",
  "code": "123456"
}
```

**Response** (Success):
```json
{
  "success": true,
  "message": "OTP verified successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clp3z9qw5000008jq8n4z8q9q",
    "phone": "+12125550123",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "profileImage": "https://..."
  }
}
```

**Errors**:
- `400` - Invalid OTP
- `400` - OTP expired
- `429` - Too many attempts
- `404` - User not found

---

## Destinations

### List Destinations

Get paginated list of destinations.

**Endpoint**: `GET /api/destinations`

**Public**: Yes

**Query Parameters**:
- `page` (int, default: 1) - Page number
- `limit` (int, default: 12) - Items per page
- `search` (string) - Search by name/description
- `country` (string) - Filter by country

**Request**:
```
GET /api/destinations?page=1&limit=12&country=Indonesia
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "dest_001",
      "name": "Bali Beach Paradise",
      "country": "Indonesia",
      "city": "Bali",
      "description": "...",
      "image": "https://...",
      "rating": 4.8,
      "reviewCount": 245,
      "price": 1500,
      "duration": 7,
      "_count": {
        "packages": 5,
        "reviews": 245
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 487,
    "pages": 41
  }
}
```

---

## Packages

### List Packages

Get paginated list of travel packages.

**Endpoint**: `GET /api/packages`

**Public**: Yes

**Query Parameters**:
- `page` (int, default: 1) - Page number
- `limit` (int, default: 12) - Items per page
- `destinationId` (string) - Filter by destination

**Request**:
```
GET /api/packages?page=1&limit=12&destinationId=dest_001
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "pkg_001",
      "name": "Bali Beach Escape",
      "description": "Relax on pristine beaches...",
      "destinationId": "dest_001",
      "price": "1500.00",
      "discount": 5,
      "duration": 7,
      "maxPeople": 20,
      "currentBookings": 8,
      "image": "https://...",
      "itinerary": "Day 1: Arrival...",
      "inclusions": ["Accommodation", "Breakfast"],
      "exclusions": ["Flights"],
      "destination": {
        "id": "dest_001",
        "name": "Bali Beach Paradise",
        "country": "Indonesia"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 145,
    "pages": 13
  }
}
```

---

## Bookings

### Get User Bookings

Get all bookings for authenticated user.

**Endpoint**: `GET /api/bookings`

**Protected**: Yes (requires auth token)

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "bk_001",
      "userId": "user_001",
      "packageId": "pkg_001",
      "startDate": "2024-04-15T00:00:00Z",
      "endDate": "2024-04-22T00:00:00Z",
      "numberOfPeople": 2,
      "totalPrice": "3000.00",
      "status": "CONFIRMED",
      "specialRequests": "Window seat preferred",
      "package": {
        "name": "Bali Beach Escape",
        "destination": {
          "name": "Bali Beach Paradise",
          "image": "https://..."
        }
      },
      "payment": {
        "status": "COMPLETED"
      }
    }
  ]
}
```

---

### Create Booking

Create a new booking.

**Endpoint**: `POST /api/bookings`

**Protected**: Yes (requires auth token)

**Request**:
```json
{
  "packageId": "pkg_001",
  "startDate": "2024-04-15T00:00:00Z",
  "endDate": "2024-04-22T00:00:00Z",
  "numberOfPeople": 2,
  "specialRequests": "Window seat preferred"
}
```

**Response** (Success):
```json
{
  "success": true,
  "data": {
    "id": "bk_001",
    "userId": "user_001",
    "packageId": "pkg_001",
    "startDate": "2024-04-15T00:00:00Z",
    "endDate": "2024-04-22T00:00:00Z",
    "numberOfPeople": 2,
    "totalPrice": "3000.00",
    "status": "PENDING",
    "specialRequests": "Window seat preferred"
  }
}
```

**Errors**:
- `400` - Missing required fields
- `400` - Not enough availability
- `401` - Unauthorized
- `404` - Package not found

---

## Payments

### Create Checkout Session

Create Stripe checkout session for payment.

**Endpoint**: `POST /api/payments/create-checkout`

**Protected**: Yes (requires auth token)

**Request**:
```json
{
  "bookingId": "bk_001"
}
```

**Response** (Success):
```json
{
  "success": true,
  "checkoutUrl": "https://checkout.stripe.com/pay/cs_test_...",
  "sessionId": "cs_test_..."
}
```

**Errors**:
- `400` - Booking ID required
- `401` - Unauthorized
- `404` - Booking not found
- `400` - Payment already completed

---

## Webhooks

### Stripe Webhook

Handle Stripe payment events.

**Endpoint**: `POST /api/webhooks/stripe`

**Public**: Yes

**Header**:
```
stripe-signature: t=1614600691,v1=...
```

**Handled Events**:
- `payment_intent.succeeded` - Payment completed
- `payment_intent.payment_failed` - Payment failed
- `charge.refunded` - Refund processed

---

## Notifications

### Get Notifications

Get user notifications.

**Endpoint**: `GET /api/notifications`

**Protected**: Yes

**Query Parameters**:
- `unreadOnly` (boolean) - Get unread only
- `limit` (int, default: 10) - Number of items

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "notif_001",
      "userId": "user_001",
      "type": "BOOKING_CONFIRMED",
      "title": "Booking Created",
      "message": "Your booking for Bali Beach Escape...",
      "isRead": false,
      "actionUrl": "/bookings/bk_001",
      "createdAt": "2024-03-15T10:30:00Z"
    }
  ]
}
```

---

## Reviews

### Create Review

Create a review for a package.

**Endpoint**: `POST /api/reviews`

**Protected**: Yes

**Request**:
```json
{
  "packageId": "pkg_001",
  "destinationId": "dest_001",
  "rating": 5,
  "title": "Amazing Experience",
  "comment": "The trip was absolutely fantastic!"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "rev_001",
    "userId": "user_001",
    "packageId": "pkg_001",
    "destinationId": "dest_001",
    "rating": 5,
    "title": "Amazing Experience",
    "comment": "The trip was absolutely fantastic!",
    "helpful": 0,
    "createdAt": "2024-03-15T10:30:00Z"
  }
}
```

---

### Get Package Reviews

Get reviews for a package.

**Endpoint**: `GET /api/reviews?packageId=pkg_001`

**Public**: Yes

**Query Parameters**:
- `packageId` (string, required) - Package ID
- `limit` (int, default: 10) - Number of reviews

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "rev_001",
      "user": {
        "firstName": "John",
        "profileImage": "https://..."
      },
      "rating": 5,
      "title": "Amazing Experience",
      "comment": "The trip was absolutely fantastic!",
      "helpful": 45,
      "createdAt": "2024-03-15T10:30:00Z"
    }
  ]
}
```

---

## Error Responses

### Standard Error Format

```json
{
  "error": "Error message",
  "status": 400
}
```

### Common Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Server Error |

---

## Authentication

All protected endpoints require:
1. Valid JWT token in cookie: `auth_token`
2. Or Bearer token in header: `Authorization: Bearer <token>`

**Get Token**:
1. Call `/api/auth/send-otp` with phone
2. Call `/api/auth/verify-otp` with OTP code
3. Receive JWT token in response

**Token Format**:
```
Header: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
Payload: {
  "userId": "user_001",
  "phone": "+12125550123",
  "email": "user@example.com",
  "iat": 1234567890,
  "exp": 1234654290
}
Signature: HMACSHA256(secret)
```

---

## Rate Limiting

- OTP requests: 3 per minute per phone
- OTP verification: 5 attempts per OTP
- General API: 100 requests per minute per user

---

## Testing

### Test Credentials

**Phone**: +12125550123
**OTP Code**: (check console or Twilio logs)

### Test Card Numbers (Stripe)

| Card | Status | Uses |
|------|--------|------|
| 4242 4242 4242 4242 | Success | Regular payments |
| 4000 0000 0000 0002 | Decline | Test declines |
| 4000 2500 0000 3155 | Auth Required | Test 3D Secure |

---

## Response Examples

### Successful Request
```bash
curl -X POST http://localhost:3000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "+12125550123"}'
```

### Protected Request
```bash
curl -X GET http://localhost:3000/api/bookings \
  -H "Cookie: auth_token=eyJhbGciOiJ..."
```

### With Bearer Token
```bash
curl -X GET http://localhost:3000/api/bookings \
  -H "Authorization: Bearer eyJhbGciOiJ..."
```

---

## Performance

- Average response time: <200ms
- Database query optimization: Indexed
- Caching: Browser cache headers set
- Pagination: Optimized with LIMIT/OFFSET

---

## Security

- All API calls over HTTPS (production)
- Request validation on all endpoints
- SQL injection prevention via Prisma
- CORS protection enabled
- Rate limiting on sensitive endpoints
- Webhook signature verification

---

## Support

For API issues:
1. Check error message in response
2. Review this documentation
3. Check application logs
4. Contact support team

---

**Last Updated**: 2024-03-15
**API Version**: 1.0
