# 🎬 Dream Light Production - Backend API

A complete backend system for Dream Light Production photography and videography business. This API manages services, gallery, bookings, testimonials, and user authentication with admin dashboard capabilities.

---

## 🚀 **QUICK START** → Open `START_HERE.md`

**New to this project?** Start with **`START_HERE.md`** for a simple 3-step setup guide!

---

## 🚀 Features

### ✅ User Authentication
- JWT-based authentication
- Secure password hashing with bcrypt
- Role-based access control (Admin & User)
- Protected routes
- User profile management

### 📸 Services Management
- CRUD operations for photography/videography services
- Image upload with Cloudinary integration
- Category-based filtering
- Price and feature management
- Admin-only access for modifications

### 🖼️ Gallery/Portfolio
- Image and video uploads
- Cloudinary storage integration
- Category and tag-based organization
- Featured items support
- Media type filtering (image/video)

### 📅 Booking System
- Client booking submissions
- Event type and date management
- Budget range selection
- Status tracking (pending, confirmed, completed, cancelled)
- Admin dashboard for booking management

### ⭐ Reviews/Testimonials
- Customer review submissions
- Rating system (1-5 stars)
- Admin approval workflow
- Featured reviews
- Event-based categorization

### 📊 Admin Dashboard
- Comprehensive statistics
- Total counts for all entities
- Recent bookings and reviews
- Average rating calculation
- Booking analytics by status and event type
- User management

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **Cloud Storage**: Cloudinary
- **Validation**: express-validator
- **CORS**: cors middleware

## 📁 Project Structure

```
Backend/
├── config/
│   ├── database.js          # MongoDB connection
│   └── cloudinary.js        # Cloudinary configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── serviceController.js # Services CRUD
│   ├── galleryController.js # Gallery CRUD
│   ├── bookingController.js # Bookings CRUD
│   ├── reviewController.js  # Reviews CRUD
│   └── adminController.js   # Admin dashboard
├── middleware/
│   ├── auth.js              # JWT authentication & authorization
│   └── errorHandler.js      # Global error handling
├── models/
│   ├── User.js              # User schema
│   ├── Service.js           # Service schema
│   ├── Gallery.js           # Gallery schema
│   ├── Booking.js           # Booking schema
│   └── Review.js            # Review schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── serviceRoutes.js     # Service endpoints
│   ├── galleryRoutes.js     # Gallery endpoints
│   ├── bookingRoutes.js     # Booking endpoints
│   ├── reviewRoutes.js      # Review endpoints
│   └── adminRoutes.js       # Admin endpoints
├── utils/
│   └── seedAdmin.js         # Admin user seeder
├── .env.example             # Environment variables template
├── server.js                # Application entry point
├── package.json
├── API_DOCUMENTATION.md     # Complete API documentation
├── FRONTEND_INTEGRATION.md  # Frontend integration guide
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Cloudinary account

### 1. Clone the repository
```bash
cd Backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/dreamlight_production

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Admin Default Credentials
ADMIN_EMAIL=admin@dreamlight.com
ADMIN_PASSWORD=Admin@123
```

### 4. Setup Cloudinary
1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get your Cloud Name, API Key, and API Secret from the dashboard
3. Add them to your `.env` file

### 5. Create Admin User
```bash
node utils/seedAdmin.js
```

This will create an admin user with credentials from your `.env` file.

### 6. Start the server

**Development mode (with nodemon):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Documentation

Complete API documentation is available in [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

### Base URL
```
http://localhost:5000/api
```

### Main Endpoints
- **Auth**: `/api/auth` - Signup, Login, Profile
- **Services**: `/api/services` - Service management
- **Gallery**: `/api/gallery` - Portfolio management
- **Bookings**: `/api/bookings` - Booking submissions
- **Reviews**: `/api/reviews` - Testimonials
- **Admin**: `/api/admin` - Dashboard & statistics

## 🔐 Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### User Roles
- **user**: Regular users (can submit bookings and reviews)
- **admin**: Full access to all features

## 🌐 Frontend Integration

Complete frontend integration guide with React examples is available in [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md)

### Quick Example
```javascript
import axios from 'axios';

// Login
const response = await axios.post('http://localhost:5000/api/auth/login', {
  email: 'admin@dreamlight.com',
  password: 'Admin@123'
});

const token = response.data.data.token;

// Get services
const services = await axios.get('http://localhost:5000/api/services');

// Submit booking
await axios.post('http://localhost:5000/api/bookings', {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890',
  eventType: 'Wedding',
  eventDate: '2024-12-25',
  budget: '1,00,000 - 2,00,000',
  message: 'Looking for wedding photography'
});
```

## 🧪 Testing the API

You can test the API using:
- **Postman**: Import the endpoints from API_DOCUMENTATION.md
- **Thunder Client** (VS Code extension)
- **cURL**: Command-line testing
- **Frontend Application**: React/Vue/Angular

## 📦 Database Models

### User
- name, email, password, phone, role, isActive

### Service
- title, description, price, category, image, features, duration, isActive

### Gallery
- title, description, mediaType, media, category, tags, isFeatured, isActive

### Booking
- name, email, phone, eventType, eventDate, venue, budget, message, status, notes

### Review
- name, email, rating, comment, eventType, isApproved, isFeatured

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Role-based access control
- Input validation
- CORS configuration
- Secure file uploads

## 🚀 Deployment

### Environment Variables
Update these for production:
- `MONGODB_URI`: Your production MongoDB connection string
- `JWT_SECRET`: Strong secret key
- `FRONTEND_URL`: Your production frontend URL
- `CLOUDINARY_*`: Your Cloudinary credentials

### Recommended Platforms
- **Backend**: Heroku, Railway, Render, DigitalOcean
- **Database**: MongoDB Atlas
- **File Storage**: Cloudinary

## 📝 Scripts

```json
{
  "start": "node server.js",
  "dev": "nodemon server.js",
  "seed:admin": "node utils/seedAdmin.js"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Dream Light Production Team

## 📞 Support

For support, email support@dreamlight.com or create an issue in the repository.

---

**Happy Coding! 🎉**

