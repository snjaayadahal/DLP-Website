# 🔄 Connection Flow Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                    (React/Vue/Angular)                           │
│                   http://localhost:3000                          │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Components:                                              │  │
│  │  - Login/Signup                                           │  │
│  │  - Services List                                          │  │
│  │  - Gallery                                                │  │
│  │  - Booking Form                                           │  │
│  │  - Reviews                                                │  │
│  │  - Admin Dashboard                                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                      │
│                           │ Axios/Fetch                          │
│                           │ HTTP Requests                        │
│                           ▼                                      │
└───────────────────────────┼──────────────────────────────────────┘
                            │
                            │ CORS Enabled
                            │
┌───────────────────────────▼──────────────────────────────────────┐
│                         BACKEND                                  │
│                      (Express.js)                                │
│                   http://localhost:5000                          │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  API Routes:                                              │  │
│  │  /api/auth      - Authentication                          │  │
│  │  /api/services  - Services CRUD                           │  │
│  │  /api/gallery   - Gallery CRUD                            │  │
│  │  /api/bookings  - Bookings CRUD                           │  │
│  │  /api/reviews   - Reviews CRUD                            │  │
│  │  /api/admin     - Admin Dashboard                         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Middleware:                                              │  │
│  │  - JWT Authentication                                     │  │
│  │  - Role-based Access Control                             │  │
│  │  - Error Handling                                         │  │
│  │  - File Upload (Multer)                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                      │
│                           ├──────────────┬──────────────────┐   │
│                           ▼              ▼                  ▼   │
└───────────────────────────┼──────────────┼──────────────────┼───┘
                            │              │                  │
                            │              │                  │
┌───────────────────────────▼──┐  ┌────────▼────────┐  ┌─────▼─────┐
│      MongoDB Database        │  │   Cloudinary    │  │   JWT     │
│   (Data Storage)             │  │ (File Storage)  │  │  Tokens   │
│                              │  │                 │  │           │
│  Collections:                │  │  Folders:       │  │  Auth:    │
│  - users                     │  │  - services/    │  │  - Sign   │
│  - services                  │  │  - gallery/     │  │  - Verify │
│  - gallery                   │  │                 │  │           │
│  - bookings                  │  │  Media:         │  │           │
│  - reviews                   │  │  - Images       │  │           │
│                              │  │  - Videos       │  │           │
│  Local or Atlas:             │  │                 │  │           │
│  mongodb://localhost:27017   │  │  Cloud-based    │  │           │
│  OR                          │  │  CDN delivery   │  │           │
│  mongodb+srv://...           │  │                 │  │           │
└──────────────────────────────┘  └─────────────────┘  └───────────┘
```

---

## Request Flow Examples

### 1. User Login Flow

```
Frontend                    Backend                     Database
   │                          │                            │
   │  POST /api/auth/login    │                            │
   ├─────────────────────────>│                            │
   │  { email, password }     │                            │
   │                          │  Find user by email        │
   │                          ├───────────────────────────>│
   │                          │                            │
   │                          │<───────────────────────────┤
   │                          │  User data                 │
   │                          │                            │
   │                          │  Compare password          │
   │                          │  (bcrypt)                  │
   │                          │                            │
   │                          │  Generate JWT token        │
   │                          │                            │
   │<─────────────────────────┤                            │
   │  { user, token }         │                            │
   │                          │                            │
   │  Store token in          │                            │
   │  localStorage            │                            │
   │                          │                            │
```

### 2. Get Services Flow (Public)

```
Frontend                    Backend                     Database
   │                          │                            │
   │  GET /api/services       │                            │
   ├─────────────────────────>│                            │
   │                          │                            │
   │                          │  Query services            │
   │                          ├───────────────────────────>│
   │                          │  (isActive: true)          │
   │                          │                            │
   │                          │<───────────────────────────┤
   │                          │  Services array            │
   │                          │                            │
   │<─────────────────────────┤                            │
   │  { services: [...] }     │                            │
   │                          │                            │
   │  Display services        │                            │
   │                          │                            │
```

### 3. Create Service Flow (Admin Only)

```
Frontend                    Backend                     Cloudinary        Database
   │                          │                            │                 │
   │  POST /api/services      │                            │                 │
   ├─────────────────────────>│                            │                 │
   │  FormData + image        │                            │                 │
   │  + JWT token             │                            │                 │
   │                          │                            │                 │
   │                          │  Verify JWT token          │                 │
   │                          │  Check admin role          │                 │
   │                          │                            │                 │
   │                          │  Upload image              │                 │
   │                          ├───────────────────────────>│                 │
   │                          │                            │                 │
   │                          │<───────────────────────────┤                 │
   │                          │  { url, publicId }         │                 │
   │                          │                            │                 │
   │                          │  Save service with image   │                 │
   │                          ├─────────────────────────────────────────────>│
   │                          │                            │                 │
   │                          │<─────────────────────────────────────────────┤
   │                          │  Service created           │                 │
   │                          │                            │                 │
   │<─────────────────────────┤                            │                 │
   │  { service }             │                            │                 │
   │                          │                            │                 │
```

### 4. Submit Booking Flow (Public)

```
Frontend                    Backend                     Database
   │                          │                            │
   │  POST /api/bookings      │                            │
   ├─────────────────────────>│                            │
   │  { name, email,          │                            │
   │    phone, eventType,     │                            │
   │    eventDate, ... }      │                            │
   │                          │                            │
   │                          │  Validate data             │
   │                          │                            │
   │                          │  Create booking            │
   │                          ├───────────────────────────>│
   │                          │  (status: pending)         │
   │                          │                            │
   │                          │<───────────────────────────┤
   │                          │  Booking saved             │
   │                          │                            │
   │<─────────────────────────┤                            │
   │  { success, message }    │                            │
   │                          │                            │
   │  Show success message    │                            │
   │                          │                            │
```

---

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    First Time Setup                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                  npm run seed:admin
                            │
                            ▼
              ┌─────────────────────────┐
              │  Admin User Created     │
              │  Email: admin@...       │
              │  Password: Admin@123    │
              └─────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    User Login Process                        │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  User enters email      │
              │  and password           │
              └─────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  POST /api/auth/login   │
              └─────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  Backend verifies       │
              │  credentials            │
              └─────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  Generate JWT token     │
              │  (expires in 7 days)    │
              └─────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  Return token + user    │
              │  data to frontend       │
              └─────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  Frontend stores token  │
              │  in localStorage        │
              └─────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              Protected Route Access                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  User makes request     │
              │  to protected route     │
              └─────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  Frontend adds token    │
              │  to Authorization       │
              │  header                 │
              └─────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  Backend verifies       │
              │  token                  │
              └─────────────────────────┘
                            │
                ┌───────────┴───────────┐
                │                       │
                ▼                       ▼
        ┌──────────────┐        ┌──────────────┐
        │ Valid Token  │        │ Invalid/     │
        │              │        │ Expired      │
        └──────────────┘        └──────────────┘
                │                       │
                ▼                       ▼
        ┌──────────────┐        ┌──────────────┐
        │ Process      │        │ Return 401   │
        │ Request      │        │ Unauthorized │
        └──────────────┘        └──────────────┘
```

---

## File Upload Flow

```
Frontend                    Backend                     Cloudinary
   │                          │                            │
   │  Select image/video      │                            │
   │                          │                            │
   │  POST /api/gallery       │                            │
   ├─────────────────────────>│                            │
   │  FormData:               │                            │
   │  - title                 │                            │
   │  - description           │                            │
   │  - category              │                            │
   │  - media (file)          │                            │
   │  + JWT token             │                            │
   │                          │                            │
   │                          │  Verify admin              │
   │                          │                            │
   │                          │  Multer processes file     │
   │                          │                            │
   │                          │  Upload to Cloudinary      │
   │                          ├───────────────────────────>│
   │                          │                            │
   │                          │                            │  Store file
   │                          │                            │  Optimize
   │                          │                            │  Generate URL
   │                          │                            │
   │                          │<───────────────────────────┤
   │                          │  { url, publicId }         │
   │                          │                            │
   │                          │  Save to database          │
   │                          │  with Cloudinary URL       │
   │                          │                            │
   │<─────────────────────────┤                            │
   │  { galleryItem }         │                            │
   │                          │                            │
   │  Display uploaded        │                            │
   │  media from CDN          │                            │
   │                          │                            │
```

---

## Environment Configuration

```
┌─────────────────────────────────────────────────────────────┐
│                    .env File Structure                       │
└─────────────────────────────────────────────────────────────┘

PORT=5000  ──────────────────────> Express Server Port

MONGODB_URI=mongodb+srv://...  ──> Database Connection
                                   │
                                   ├─> Local: mongodb://localhost:27017/...
                                   └─> Atlas: mongodb+srv://user:pass@...

JWT_SECRET=secret_key  ──────────> Token Signing Key
JWT_EXPIRE=7d  ──────────────────> Token Expiration

CLOUDINARY_CLOUD_NAME=...  ──────> File Storage
CLOUDINARY_API_KEY=...       │
CLOUDINARY_API_SECRET=...    └──> Upload Credentials

FRONTEND_URL=http://localhost:3000  ──> CORS Configuration

ADMIN_EMAIL=admin@...  ──────────> Default Admin
ADMIN_PASSWORD=...               └> Credentials
```

---

## Quick Connection Test

```bash
# Terminal 1: Start Backend
cd Backend
npm run dev

# Terminal 2: Test API
curl http://localhost:5000

# Terminal 3: Test Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dreamlight.com","password":"Admin@123"}'

# Terminal 4: Start Frontend (if you have one)
cd frontend
npm start
```

---

## Success Indicators

✅ **Backend Running:**
```
✅ MongoDB Connected
🚀 Server running on port 5000
```

✅ **Database Connected:**
```
📊 Database: dreamlight_production
```

✅ **Frontend Connected:**
- No CORS errors
- API calls successful
- Data displays correctly

✅ **Cloudinary Working:**
- Images upload successfully
- URLs are accessible
- Files appear in Cloudinary dashboard

---

**Your complete system is now connected and ready! 🎉**

