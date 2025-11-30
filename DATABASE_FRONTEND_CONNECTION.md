# 🔌 Database & Frontend Connection Guide

## Part 1: Connect to Database (MongoDB)

### Option A: Local MongoDB (For Development)

#### Step 1: Install MongoDB Locally
**Windows:**
1. Download from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install MongoDB Community Server
3. MongoDB will run automatically on `mongodb://localhost:27017`

**Mac (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

#### Step 2: Update .env File
```env
MONGODB_URI=mongodb://localhost:27017/dreamlight_production
```

#### Step 3: Test Connection
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
📊 Database: dreamlight_production
```

---

### Option B: MongoDB Atlas (Cloud - Recommended)

#### Step 1: Create Free MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Sign up with email or Google

#### Step 2: Create a Cluster
1. After login, click **"Build a Database"**
2. Choose **FREE** tier (M0 Sandbox)
3. Select **Cloud Provider**: AWS, Google Cloud, or Azure
4. Select **Region**: Choose closest to your location
5. Cluster Name: Leave as default or name it `DreamLight`
6. Click **"Create"** (takes 3-5 minutes)

#### Step 3: Create Database User
1. Click **"Security"** → **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Username: `dreamlight_admin`
5. Password: Click **"Autogenerate Secure Password"** (copy it!)
6. Database User Privileges: **"Read and write to any database"**
7. Click **"Add User"**

**Save these credentials:**
```
Username: dreamlight_admin
Password: [your generated password]
```

#### Step 4: Whitelist Your IP Address
1. Click **"Security"** → **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - This adds `0.0.0.0/0`
4. Click **"Confirm"**

**Note:** For production, add only your server's IP address.

#### Step 5: Get Connection String
1. Go back to **"Database"** → **"Clusters"**
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Driver: **Node.js**
5. Version: **4.1 or later**
6. Copy the connection string

It looks like:
```
mongodb+srv://dreamlight_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

#### Step 6: Update Connection String
1. Replace `<password>` with your actual password
2. Add database name after `.net/`

Final connection string:
```
mongodb+srv://dreamlight_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

#### Step 7: Update .env File
```env
MONGODB_URI=mongodb+srv://dreamlight_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

#### Step 8: Test Connection
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📊 Database: dreamlight_production
```

---

## Part 2: Connect Frontend to Backend

### Step 1: Ensure Backend is Running

```bash
# In your Backend folder
npm run dev
```

Server should be running at: `http://localhost:5000`

### Step 2: Test Backend API

Open browser and go to: `http://localhost:5000`

You should see:
```json
{
  "success": true,
  "message": "🎬 Dream Light Production API is running!",
  "version": "1.0.0"
}
```

### Step 3: Create Admin User

```bash
npm run seed:admin
```

You should see:
```
✅ Admin user created successfully!
📧 Email: admin@dreamlight.com
🔑 Password: Admin@123
```

---

## Part 3: Frontend Setup

### Option A: Create New React Frontend

#### Step 1: Create React App
```bash
# Go to your project root (parent of Backend folder)
cd ..
npx create-react-app frontend
cd frontend
```

#### Step 2: Install Axios
```bash
npm install axios
```

#### Step 3: Create API Configuration

Create `src/config/api.js`:
```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

#### Step 4: Create Environment File

Create `.env` in frontend folder:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

### Option B: Connect Existing Frontend

#### Step 1: Install Axios (if not installed)
```bash
npm install axios
```

#### Step 2: Update API Base URL

Find your API configuration file and update:
```javascript
const API_URL = 'http://localhost:5000/api';
```

#### Step 3: Update CORS in Backend

In your Backend `.env` file:
```env
FRONTEND_URL=http://localhost:3000
```

If your frontend runs on a different port, update accordingly.

---

## Part 4: Test the Connection

### Test 1: Login from Frontend

Create a simple login component:

```javascript
import React, { useState } from 'react';
import api from './config/api';

function Login() {
  const [email, setEmail] = useState('admin@dreamlight.com');
  const [password, setPassword] = useState('Admin@123');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
      setMessage('✅ Login successful!');
      console.log('User:', response.data.data.user);
    } catch (error) {
      setMessage('❌ ' + (error.response?.data?.message || 'Login failed'));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Test Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ display: 'block', margin: '10px 0', padding: '8px' }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ display: 'block', margin: '10px 0', padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 20px' }}>
          Login
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
```

### Test 2: Fetch Services

```javascript
import React, { useState, useEffect } from 'react';
import api from './config/api';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await api.get('/services');
      setServices(response.data.data.services);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Services ({services.length})</h2>
      {services.map((service) => (
        <div key={service._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <p>Price: ₹{service.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Services;
```

---

## Part 5: Complete Connection Checklist

### Backend Checklist
- [ ] MongoDB is running (local or Atlas)
- [ ] `.env` file configured with correct `MONGODB_URI`
- [ ] Backend server running (`npm run dev`)
- [ ] Admin user created (`npm run seed:admin`)
- [ ] API accessible at `http://localhost:5000`
- [ ] CORS configured with `FRONTEND_URL`

### Frontend Checklist
- [ ] Axios installed
- [ ] API configuration file created
- [ ] Base URL set to `http://localhost:5000/api`
- [ ] Frontend running (usually `npm start`)
- [ ] Can access backend API
- [ ] Login working
- [ ] Token stored in localStorage

---

## 🐛 Troubleshooting

### Issue 1: Cannot connect to MongoDB
**Error:** `MongooseServerSelectionError`

**Solutions:**
- Check if MongoDB is running locally
- Verify connection string in `.env`
- For Atlas: Check IP whitelist and user credentials
- Check internet connection (for Atlas)

### Issue 2: CORS Error in Frontend
**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solutions:**
```javascript
// In Backend server.js - already configured, but verify:
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
};
app.use(cors(corsOptions));
```

Update Backend `.env`:
```env
FRONTEND_URL=http://localhost:3000
```

### Issue 3: 401 Unauthorized
**Error:** `Not authorized to access this route`

**Solutions:**
- Make sure you're logged in
- Check if token is in localStorage
- Verify token is sent in Authorization header
- Token might be expired - login again

### Issue 4: Network Error
**Error:** `Network Error` or `ERR_CONNECTION_REFUSED`

**Solutions:**
- Check if backend is running
- Verify backend URL is correct
- Check firewall settings
- Ensure port 5000 is not blocked

---

## 📊 Verify Everything is Working

### Test in Browser Console

```javascript
// Test 1: Check if backend is accessible
fetch('http://localhost:5000')
  .then(res => res.json())
  .then(data => console.log('✅ Backend:', data));

// Test 2: Login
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
    console.log('✅ Login:', data);
    localStorage.setItem('token', data.data.token);
  });

// Test 3: Get services
fetch('http://localhost:5000/api/services')
  .then(res => res.json())
  .then(data => console.log('✅ Services:', data));
```

---

## ✅ Success Indicators

You're successfully connected when:

1. **Backend Console Shows:**
   ```
   ✅ MongoDB Connected: [your-host]
   📊 Database: dreamlight_production
   🚀 Server running on port 5000
   ```

2. **Frontend Can:**
   - Login successfully
   - Fetch services
   - Submit bookings
   - Display gallery items
   - No CORS errors in console

3. **Database Shows:**
   - Collections created (users, services, bookings, etc.)
   - Admin user exists
   - Data is being saved

---

## 🎉 You're Connected!

Your backend is now connected to:
- ✅ MongoDB Database (local or Atlas)
- ✅ Frontend Application
- ✅ Cloudinary (for file uploads)

**Next Steps:**
1. Start creating services from admin panel
2. Upload gallery items
3. Test booking submissions
4. Build out your frontend UI

Need more help? Check:
- `API_DOCUMENTATION.md` - All API endpoints
- `FRONTEND_INTEGRATION.md` - Detailed frontend examples
- `QUICK_START.md` - Quick setup guide

