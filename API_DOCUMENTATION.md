# Dream Light Production - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 📋 Table of Contents
1. [Authentication](#authentication-endpoints)
2. [Services](#services-endpoints)
3. [Gallery](#gallery-endpoints)
4. [Bookings](#bookings-endpoints)
5. [Reviews](#reviews-endpoints)
6. [Admin](#admin-endpoints)

---

## Authentication Endpoints

### 1. User Signup
**POST** `/auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "64abc123...",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. User Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "64abc123...",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. Get Current User Profile
**GET** `/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "64abc123...",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "role": "user",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### 4. Update User Profile
**PUT** `/auth/profile`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "9876543210"
}
```

---

## Services Endpoints

### 1. Get All Services
**GET** `/services`

**Query Parameters:**
- `category` (optional): Filter by category
- `isActive` (optional): Filter by active status (true/false)

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": {
    "services": [
      {
        "_id": "64abc123...",
        "title": "Wedding Photography",
        "description": "Complete wedding photography package",
        "price": 50000,
        "category": "Wedding Photography",
        "image": {
          "url": "https://res.cloudinary.com/...",
          "publicId": "dreamlight/services/..."
        },
        "features": ["Full day coverage", "Edited photos", "Album"],
        "duration": "Full day",
        "isActive": true,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

### 2. Get Single Service
**GET** `/services/:id`

### 3. Create Service (Admin Only)
**POST** `/services`

**Headers:** 
- `Authorization: Bearer <admin_token>`
- `Content-Type: multipart/form-data`

**Form Data:**
```
title: Wedding Photography
description: Complete wedding photography package
price: 50000
category: Wedding Photography
features: ["Full day coverage", "Edited photos", "Album"]
duration: Full day
image: <file>
```

### 4. Update Service (Admin Only)
**PUT** `/services/:id`

**Headers:** 
- `Authorization: Bearer <admin_token>`
- `Content-Type: multipart/form-data`

### 5. Delete Service (Admin Only)
**DELETE** `/services/:id`

**Headers:** `Authorization: Bearer <admin_token>`

---

## Gallery Endpoints

### 1. Get All Gallery Items
**GET** `/gallery`

**Query Parameters:**
- `category` (optional): Filter by category
- `mediaType` (optional): Filter by type (image/video)
- `isFeatured` (optional): Filter featured items (true/false)

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": {
    "galleryItems": [
      {
        "_id": "64abc123...",
        "title": "Beautiful Wedding Moments",
        "description": "Captured at XYZ venue",
        "mediaType": "image",
        "media": {
          "url": "https://res.cloudinary.com/...",
          "publicId": "dreamlight/gallery/..."
        },
        "category": "Wedding",
        "tags": ["wedding", "outdoor", "couple"],
        "isFeatured": true,
        "isActive": true
      }
    ]
  }
}
```

### 2. Upload Gallery Item (Admin Only)
**POST** `/gallery`

**Headers:** 
- `Authorization: Bearer <admin_token>`
- `Content-Type: multipart/form-data`

**Form Data:**
```
title: Beautiful Wedding Moments
description: Captured at XYZ venue
category: Wedding
tags: ["wedding", "outdoor", "couple"]
isFeatured: true
media: <file>
```

### 3. Update Gallery Item (Admin Only)
**PUT** `/gallery/:id`

### 4. Delete Gallery Item (Admin Only)
**DELETE** `/gallery/:id`

---

## Bookings Endpoints

### 1. Create Booking (Public)
**POST** `/bookings`

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "9876543210",
  "eventType": "Wedding",
  "eventDate": "2024-12-25",
  "venue": "Grand Hotel",
  "budget": "1,00,000 - 2,00,000",
  "message": "Looking for full day wedding coverage"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Booking submitted successfully. We will contact you soon!",
  "data": {
    "booking": {
      "_id": "64abc123...",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "status": "pending"
    }
  }
}
```

### 2. Get All Bookings (Admin Only)
**GET** `/bookings`

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:**
- `status` (optional): Filter by status
- `eventType` (optional): Filter by event type

### 3. Update Booking Status (Admin Only)
**PUT** `/bookings/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "status": "confirmed",
  "notes": "Confirmed for Dec 25, 2024"
}
```

### 4. Delete Booking (Admin Only)
**DELETE** `/bookings/:id`

---

## Reviews Endpoints

### 1. Get All Reviews (Public - Approved Only)
**GET** `/reviews`

**Query Parameters:**
- `isFeatured` (optional): Filter featured reviews
- `eventType` (optional): Filter by event type

**Response:**
```json
{
  "success": true,
  "count": 15,
  "data": {
    "reviews": [
      {
        "_id": "64abc123...",
        "name": "Sarah Johnson",
        "rating": 5,
        "comment": "Amazing service! Highly recommended.",
        "eventType": "Wedding",
        "isApproved": true,
        "isFeatured": true,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

### 2. Submit Review (Public)
**POST** `/reviews`

**Request Body:**
```json
{
  "name": "Sarah Johnson",
  "email": "sarah@example.com",
  "rating": 5,
  "comment": "Amazing service! Highly recommended.",
  "eventType": "Wedding"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your review! It will be published after approval.",
  "data": {
    "review": {
      "_id": "64abc123...",
      "name": "Sarah Johnson",
      "rating": 5,
      "isApproved": false
    }
  }
}
```

### 3. Approve/Feature Review (Admin Only)
**PUT** `/reviews/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "isApproved": true,
  "isFeatured": true
}
```

### 4. Delete Review (Admin Only)
**DELETE** `/reviews/:id`

---

## Admin Endpoints

### 1. Get Dashboard Statistics
**GET** `/admin/stats`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalServices": 10,
      "activeServices": 8,
      "totalGalleryItems": 50,
      "totalImages": 45,
      "totalVideos": 5,
      "totalBookings": 25,
      "pendingBookings": 5,
      "confirmedBookings": 15,
      "totalReviews": 30,
      "approvedReviews": 25,
      "pendingReviews": 5,
      "totalUsers": 100,
      "adminUsers": 2,
      "averageRating": "4.8"
    },
    "recentBookings": [...],
    "recentReviews": [...],
    "bookingsByStatus": [...],
    "bookingsByEventType": [...]
  }
}
```

### 2. Get All Users
**GET** `/admin/users`

**Headers:** `Authorization: Bearer <admin_token>`

### 3. Update User Role
**PUT** `/admin/users/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "role": "admin",
  "isActive": true
}
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Service Categories
- Wedding Photography
- Event Coverage
- Corporate Events
- Birthday Parties
- Pre-Wedding Shoot
- Cinematography
- Drone Photography
- Product Photography
- Other

## Event Types (Bookings/Reviews)
- Wedding
- Pre-Wedding
- Birthday Party
- Corporate Event
- Product Shoot
- Other

## Booking Status
- pending
- contacted
- confirmed
- completed
- cancelled

## Budget Ranges
- Under 50,000
- 50,000 - 1,00,000
- 1,00,000 - 2,00,000
- 2,00,000 - 5,00,000
- Above 5,00,000
- Not Sure

