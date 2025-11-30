# 🚀 Complete Setup Instructions - Dream Light Production

## 📋 What You Need Before Starting

1. **Node.js** installed (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** - Choose one:
   - Local MongoDB - [Download here](https://www.mongodb.com/try/download/community)
   - MongoDB Atlas (Cloud) - [Sign up free](https://www.mongodb.com/cloud/atlas)
3. **Cloudinary Account** - [Sign up free](https://cloudinary.com/)
4. **Code Editor** - VS Code recommended

---

## 🎯 Step-by-Step Setup (15 Minutes)

### STEP 1: Install Dependencies ⏱️ 2 minutes

Open terminal in the Backend folder:

```bash
npm install
```

Wait for installation to complete. You should see:
```
added 156 packages
```

---

### STEP 2: Setup MongoDB Database ⏱️ 5 minutes

#### Option A: MongoDB Atlas (Cloud - Easier)

1. **Go to:** https://www.mongodb.com/cloud/atlas
2. **Click:** "Try Free" and sign up
3. **Create Cluster:**
   - Click "Build a Database"
   - Choose **FREE** (M0)
   - Select region closest to you
   - Click "Create"
   - Wait 3-5 minutes

4. **Create Database User:**
   - Go to "Security" → "Database Access"
   - Click "Add New Database User"
   - Username: `dreamlight_admin`
   - Click "Autogenerate Secure Password" → **COPY IT!**
   - Click "Add User"

5. **Allow Access:**
   - Go to "Security" → "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere"
   - Click "Confirm"

6. **Get Connection String:**
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://dreamlight_admin:<password>@cluster0.xxxxx.mongodb.net/`

7. **Prepare Your Connection String:**
   - Replace `<password>` with your actual password
   - Add `dreamlight_production` after `.net/`
   
   Final format:
   ```
   mongodb+srv://dreamlight_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
   ```

#### Option B: Local MongoDB (For Development)

If you have MongoDB installed locally:
```
mongodb://localhost:27017/dreamlight_production
```

---

### STEP 3: Setup Cloudinary ⏱️ 3 minutes

1. **Go to:** https://cloudinary.com/
2. **Sign up** for free account
3. **Go to Dashboard**
4. **Copy these 3 values:**
   - Cloud Name: `dxxxxxxxxx`
   - API Key: `123456789012345`
   - API Secret: `abcdefghijklmnopqrstuvwxyz`

---

### STEP 4: Configure Environment Variables ⏱️ 2 minutes

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```
   
   Or manually create a file named `.env` in the Backend folder

2. **Edit `.env` file** with your actual values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration - PASTE YOUR MONGODB CONNECTION STRING HERE
MONGODB_URI=mongodb+srv://dreamlight_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=my_super_secret_key_12345_change_in_production
JWT_EXPIRE=7d

# Cloudinary Configuration - PASTE YOUR CLOUDINARY CREDENTIALS HERE
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Admin Default Credentials
ADMIN_EMAIL=admin@dreamlight.com
ADMIN_PASSWORD=Admin@123
```

**Important:** Replace these values:
- `MONGODB_URI` - Your MongoDB connection string
- `CLOUDINARY_CLOUD_NAME` - Your Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Your Cloudinary API key
- `CLOUDINARY_API_SECRET` - Your Cloudinary API secret

---

### STEP 5: Create Admin User ⏱️ 1 minute

```bash
npm run seed:admin
```

You should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📊 Database: dreamlight_production
✅ Admin user created successfully!
📧 Email: admin@dreamlight.com
🔑 Password: Admin@123
```

**Save these credentials!** You'll need them to login.

---

### STEP 6: Start the Backend Server ⏱️ 1 minute

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📊 Database: dreamlight_production
🚀 Server running on port 5000
📍 Environment: development
🌐 API URL: http://localhost:5000

✨ Dream Light Production Backend is ready!
```

**Keep this terminal open!** The server needs to keep running.

---

### STEP 7: Test the Backend ⏱️ 1 minute

Open your browser and go to:
```
http://localhost:5000
```

You should see:
```json
{
  "success": true,
  "message": "🎬 Dream Light Production API is running!",
  "version": "1.0.0"
}
```

✅ **Success!** Your backend is running!

---

## 🎨 Connect Your Frontend

### If You Have a Frontend Already:

1. **Install Axios** (if not installed):
   ```bash
   npm install axios
   ```

2. **Create API config file** (`src/config/api.js`):
   ```javascript
   import axios from 'axios';

   const api = axios.create({
     baseURL: 'http://localhost:5000/api',
     headers: {
       'Content-Type': 'application/json',
     },
   });

   // Add token to requests
   api.interceptors.request.use((config) => {
     const token = localStorage.getItem('token');
     if (token) {
       config.headers.Authorization = `Bearer ${token}`;
     }
     return config;
   });

   export default api;
   ```

3. **Test Login:**
   ```javascript
   import api from './config/api';

   const login = async () => {
     const response = await api.post('/auth/login', {
       email: 'admin@dreamlight.com',
       password: 'Admin@123'
     });
     localStorage.setItem('token', response.data.data.token);
     console.log('Logged in!', response.data.data.user);
   };
   ```

### If You Need to Create a Frontend:

```bash
# Go to parent directory
cd ..

# Create React app
npx create-react-app frontend

# Go to frontend
cd frontend

# Install axios
npm install axios

# Start frontend
npm start
```

Frontend will run at: `http://localhost:3000`

---

## ✅ Verification Checklist

Check all these:

- [ ] Dependencies installed (`npm install` completed)
- [ ] MongoDB Atlas cluster created OR local MongoDB running
- [ ] Cloudinary account created
- [ ] `.env` file created and configured
- [ ] Admin user created (`npm run seed:admin` successful)
- [ ] Backend server running (`npm run dev`)
- [ ] Browser shows API running at `http://localhost:5000`
- [ ] No errors in terminal

---

## 🧪 Test Your Setup

### Test 1: Health Check
Open browser: `http://localhost:5000`
Expected: JSON response with success message

### Test 2: Login Test
Use Postman or browser console:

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
.then(data => console.log(data));
```

Expected: Success response with token

### Test 3: Get Services
```javascript
fetch('http://localhost:5000/api/services')
.then(res => res.json())
.then(data => console.log(data));
```

Expected: Empty array (no services yet)

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:** 
- Check your `MONGODB_URI` in `.env`
- For Atlas: Verify password and IP whitelist
- For local: Make sure MongoDB is running

### Issue: "Port 5000 already in use"
**Solution:**
- Change `PORT=5001` in `.env`
- Or kill the process using port 5000

### Issue: "Cloudinary upload failed"
**Solution:**
- Verify Cloudinary credentials in `.env`
- Check cloud name, API key, and API secret

### Issue: "Admin user already exists"
**Solution:**
- This is normal if you ran seed script twice
- You can still login with existing credentials

---

## 📚 Next Steps

Now that your backend is running:

1. **Read the API Documentation:**
   - Open `API_DOCUMENTATION.md`
   - See all available endpoints

2. **Test with Postman:**
   - Import `POSTMAN_COLLECTION.json`
   - Test all endpoints

3. **Build Your Frontend:**
   - Follow `FRONTEND_INTEGRATION.md`
   - Use provided React examples

4. **Create Content:**
   - Login as admin
   - Create services
   - Upload gallery items
   - Test bookings

---

## 🎉 Congratulations!

Your Dream Light Production backend is now:
- ✅ Connected to MongoDB
- ✅ Connected to Cloudinary
- ✅ Running and ready for requests
- ✅ Ready to connect with frontend

**You're all set to start building! 🚀**

---

## 📞 Need Help?

Check these files:
- `DATABASE_FRONTEND_CONNECTION.md` - Detailed connection guide
- `QUICK_START.md` - Quick reference
- `API_DOCUMENTATION.md` - All API endpoints
- `FRONTEND_INTEGRATION.md` - Frontend examples

**Happy Coding! 💻✨**

