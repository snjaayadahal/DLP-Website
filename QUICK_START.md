# 🚀 Quick Start Guide - Dream Light Production Backend

## Prerequisites Checklist
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed or MongoDB Atlas account
- [ ] Cloudinary account (free tier works)
- [ ] Code editor (VS Code recommended)

## Step-by-Step Setup (5 minutes)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` file with your credentials:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dreamlight_production
JWT_SECRET=your_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@dreamlight.com
ADMIN_PASSWORD=Admin@123
```

### 3️⃣ Get Cloudinary Credentials
1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. Go to Dashboard
4. Copy: Cloud Name, API Key, API Secret
5. Paste into `.env` file

### 4️⃣ Start MongoDB
**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas:**
- Create free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Get connection string
- Update `MONGODB_URI` in `.env`

### 5️⃣ Create Admin User
```bash
npm run seed:admin
```

You should see:
```
✅ Admin user created successfully!
📧 Email: admin@dreamlight.com
🔑 Password: Admin@123
```

### 6️⃣ Start the Server
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
📊 Database: dreamlight_production
🚀 Server running on port 5000
📍 Environment: development
🌐 API URL: http://localhost:5000
✨ Dream Light Production Backend is ready!
```

## ✅ Verify Installation

### Test 1: Health Check
Open browser: `http://localhost:5000`

Expected response:
```json
{
  "success": true,
  "message": "🎬 Dream Light Production API is running!",
  "version": "1.0.0"
}
```

### Test 2: Login as Admin
Using Postman/Thunder Client:

**POST** `http://localhost:5000/api/auth/login`
```json
{
  "email": "admin@dreamlight.com",
  "password": "Admin@123"
}
```

Expected response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "...",
      "name": "Admin",
      "email": "admin@dreamlight.com",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Copy the token** - you'll need it for admin operations!

### Test 3: Get Dashboard Stats
**GET** `http://localhost:5000/api/admin/stats`

Headers:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

Expected response:
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalServices": 0,
      "totalBookings": 0,
      "totalReviews": 0,
      ...
    }
  }
}
```

## 🎯 Next Steps

### 1. Create Your First Service
**POST** `http://localhost:5000/api/services`

Headers:
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: multipart/form-data
```

Form Data:
- title: "Wedding Photography"
- description: "Complete wedding photography package"
- price: 50000
- category: "Wedding Photography"
- features: ["Full day coverage", "Edited photos", "Album"]
- duration: "Full day"
- image: [Upload an image file]

### 2. Upload Gallery Item
**POST** `http://localhost:5000/api/gallery`

Headers:
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: multipart/form-data
```

Form Data:
- title: "Beautiful Wedding"
- description: "Wedding at Grand Hotel"
- category: "Wedding"
- tags: ["wedding", "outdoor"]
- isFeatured: true
- media: [Upload image/video file]

### 3. Test Public Endpoints

**Get Services** (No auth required):
```
GET http://localhost:5000/api/services
```

**Get Gallery** (No auth required):
```
GET http://localhost:5000/api/gallery
```

**Submit Booking** (No auth required):
```
POST http://localhost:5000/api/bookings
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "eventType": "Wedding",
  "eventDate": "2024-12-25",
  "budget": "1,00,000 - 2,00,000",
  "message": "Looking for wedding photography"
}
```

## 📚 Documentation

- **Complete API Docs**: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- **Frontend Integration**: [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md)
- **Full README**: [README.md](./README.md)

## 🛠️ Useful Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Create admin user
npm run seed:admin
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running
```bash
mongod
```

### Cloudinary Upload Error
```
Error: Must supply cloud_name
```
**Solution**: Check your `.env` file has correct Cloudinary credentials

### JWT Error
```
Error: jwt must be provided
```
**Solution**: Include Authorization header with Bearer token

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in `.env` or kill process using port 5000

## 🎉 You're All Set!

Your Dream Light Production backend is now running!

### What You Can Do Now:
✅ Create and manage services  
✅ Upload gallery images/videos  
✅ Receive and manage bookings  
✅ Collect and approve reviews  
✅ View admin dashboard statistics  
✅ Manage users and roles  

### Connect Your Frontend:
Follow the [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md) guide to connect your React/Vue/Angular frontend.

---

**Need Help?** Check the documentation or create an issue!

**Happy Coding! 🚀**

