# ⚡ Quick Reference Card - Dream Light Production Backend

## 🚀 Quick Start Commands

```bash
# 1. Install dependencies
npm install

# 2. Test your connections
npm run test:connection

# 3. Create admin user
npm run seed:admin

# 4. Start development server
npm run dev

# 5. Start production server
npm start
```

---

## 🔑 Default Admin Credentials

```
Email: admin@dreamlight.com
Password: Admin@123
```

**⚠️ Change these after first login!**

---

## 🌐 API Base URLs

**Local Development:**
```
Backend:  http://localhost:5000
API:      http://localhost:5000/api
Frontend: http://localhost:3000
```

**Health Check:**
```
http://localhost:5000
```

---

## 📡 Main API Endpoints

### Authentication
```
POST   /api/auth/signup          - Register new user
POST   /api/auth/login           - Login user
GET    /api/auth/me              - Get current user (protected)
PUT    /api/auth/profile         - Update profile (protected)
```

### Services
```
GET    /api/services             - Get all services
GET    /api/services/:id         - Get single service
POST   /api/services             - Create service (admin)
PUT    /api/services/:id         - Update service (admin)
DELETE /api/services/:id         - Delete service (admin)
```

### Gallery
```
GET    /api/gallery              - Get gallery items
GET    /api/gallery/:id          - Get single item
POST   /api/gallery              - Upload item (admin)
PUT    /api/gallery/:id          - Update item (admin)
DELETE /api/gallery/:id          - Delete item (admin)
```

### Bookings
```
POST   /api/bookings             - Submit booking (public)
GET    /api/bookings             - Get all bookings (admin)
GET    /api/bookings/:id         - Get single booking (admin)
PUT    /api/bookings/:id         - Update booking (admin)
DELETE /api/bookings/:id         - Delete booking (admin)
```

### Reviews
```
GET    /api/reviews              - Get approved reviews
POST   /api/reviews              - Submit review (public)
PUT    /api/reviews/:id          - Approve/feature review (admin)
DELETE /api/reviews/:id          - Delete review (admin)
```

### Admin
```
GET    /api/admin/stats          - Dashboard statistics (admin)
GET    /api/admin/users          - Get all users (admin)
PUT    /api/admin/users/:id      - Update user role (admin)
```

---

## 🔐 Authentication Headers

**For Protected Routes:**
```javascript
headers: {
  'Authorization': 'Bearer YOUR_JWT_TOKEN'
}
```

---

## 📝 Example API Calls

### Login
```javascript
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@dreamlight.com',
    password: 'Admin@123'
  })
})
.then(res => res.json())
.then(data => {
  localStorage.setItem('token', data.data.token);
  console.log('Logged in!', data.data.user);
});
```

### Get Services
```javascript
fetch('http://localhost:5000/api/services')
  .then(res => res.json())
  .then(data => console.log(data.data.services));
```

### Create Service (Admin)
```javascript
const formData = new FormData();
formData.append('title', 'Wedding Photography');
formData.append('description', 'Professional wedding photography');
formData.append('price', '50000');
formData.append('category', 'Wedding Photography');
formData.append('features', JSON.stringify(['HD Photos', '2 Photographers']));
formData.append('duration', '8 hours');
formData.append('image', fileInput.files[0]);

fetch('http://localhost:5000/api/services', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
})
.then(res => res.json())
.then(data => console.log('Service created!', data));
```

### Submit Booking
```javascript
fetch('http://localhost:5000/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '9876543210',
    eventType: 'Wedding',
    eventDate: '2024-12-25',
    venue: 'Grand Hotel',
    budget: '50,000 - 1,00,000',
    message: 'Need wedding photography'
  })
})
.then(res => res.json())
.then(data => console.log('Booking submitted!', data));
```

---

## 🗄️ Database Collections

```
users       - User accounts (admin/normal)
services    - Photography/videography services
gallery     - Portfolio images and videos
bookings    - Client booking requests
reviews     - Customer testimonials
```

---

## 📁 Project Structure

```
Backend/
├── config/
│   ├── database.js          - MongoDB connection
│   └── cloudinary.js        - Cloudinary setup
├── models/                  - Mongoose schemas
├── controllers/             - Business logic
├── routes/                  - API routes
├── middleware/              - Auth & error handling
├── utils/                   - Helper functions
├── server.js                - Main app
├── .env                     - Environment variables
└── package.json             - Dependencies
```

---

## 🔧 Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@dreamlight.com
ADMIN_PASSWORD=Admin@123
```

---

## 🐛 Common Issues

### MongoDB Connection Error
```bash
# Check connection string in .env
# For Atlas: Verify password and IP whitelist
# For local: Ensure MongoDB is running
```

### CORS Error
```bash
# Update FRONTEND_URL in .env
# Restart backend server
```

### Port Already in Use
```bash
# Change PORT in .env to 5001 or another port
# Or kill process using port 5000
```

### Cloudinary Upload Failed
```bash
# Verify credentials in .env
# Check Cloudinary dashboard
```

---

## 📚 Documentation Files

- `SETUP_INSTRUCTIONS.md` - Complete setup guide
- `DATABASE_FRONTEND_CONNECTION.md` - Connection guide
- `API_DOCUMENTATION.md` - All API endpoints
- `FRONTEND_INTEGRATION.md` - Frontend examples
- `DEPLOYMENT_GUIDE.md` - Deploy to production
- `CONNECTION_FLOW.md` - System architecture
- `QUICK_START.md` - 5-minute setup

---

## 🧪 Testing

### Test Connection
```bash
npm run test:connection
```

### Test with Postman
1. Import `POSTMAN_COLLECTION.json`
2. Set environment variable: `baseUrl = http://localhost:5000/api`
3. Test all endpoints

### Test in Browser
```
http://localhost:5000
```

---

## 📊 Service Categories

```
- Wedding Photography
- Event Coverage
- Corporate Events
- Birthday Parties
- Pre-Wedding Shoot
- Cinematography
- Drone Photography
- Product Photography
- Other
```

---

## 💰 Budget Ranges

```
- Under ₹50,000
- ₹50,000 - ₹1,00,000
- ₹1,00,000 - ₹2,00,000
- ₹2,00,000 - ₹3,00,000
- ₹3,00,000 - ₹5,00,000
- Above ₹5,00,000
```

---

## 📞 Support

**Need Help?**
1. Check documentation files
2. Review error messages in terminal
3. Test connections: `npm run test:connection`
4. Verify .env configuration

---

## ✅ Pre-Launch Checklist

- [ ] Dependencies installed
- [ ] .env configured
- [ ] MongoDB connected
- [ ] Cloudinary configured
- [ ] Admin user created
- [ ] Server running
- [ ] API accessible
- [ ] Frontend connected
- [ ] CORS working
- [ ] File uploads working

---

**Quick Help Commands:**
```bash
npm run test:connection  # Test all connections
npm run seed:admin       # Create admin user
npm run dev              # Start development server
npm start                # Start production server
```

**🎉 Happy Coding!**

