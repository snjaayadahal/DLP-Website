# 🔑 How to Get Your Credentials

## Part 1: MongoDB Atlas Setup (5 minutes)

### Step 1: Create Account
1. Go to: **https://www.mongodb.com/cloud/atlas**
2. Click **"Try Free"**
3. Sign up with:
   - Email and password, OR
   - Google account, OR
   - GitHub account

### Step 2: Create Your First Cluster
1. After login, you'll see **"Create a deployment"** or **"Build a Database"**
2. Click it
3. Choose deployment option:
   - Select **"M0 FREE"** (the free tier)
   - Cloud Provider: Choose **AWS**, **Google Cloud**, or **Azure** (doesn't matter)
   - Region: Choose closest to your location (e.g., Mumbai for India)
4. Cluster Name: Leave default or name it `DreamLight`
5. Click **"Create"**
6. Wait 3-5 minutes for cluster to be created

### Step 3: Create Database User
1. You'll see a security quickstart screen
2. Under **"How would you like to authenticate your connection?"**
   - Choose **"Username and Password"**
3. Create credentials:
   - Username: `dreamlight_admin` (or any name you want)
   - Password: Click **"Autogenerate Secure Password"**
   - **IMPORTANT:** Click the copy icon to copy the password!
   - Save it somewhere safe (you'll need it in .env file)
4. Click **"Create User"**

**Save these:**
```
Username: dreamlight_admin
Password: [the password you copied]
```

### Step 4: Set Network Access
1. Still on the security quickstart screen
2. Under **"Where would you like to connect from?"**
   - Choose **"My Local Environment"**
3. Click **"Add My Current IP Address"**
4. For development, also add:
   - Click **"Add IP Address"**
   - Enter: `0.0.0.0/0` (allows access from anywhere)
   - Description: `Allow all for development`
   - Click **"Add Entry"**
5. Click **"Finish and Close"**

### Step 5: Get Connection String
1. Click **"Go to Databases"** or navigate to **"Database"** in left menu
2. You'll see your cluster (e.g., Cluster0)
3. Click **"Connect"** button
4. Choose **"Connect your application"**
5. Driver: **Node.js**
6. Version: **4.1 or later**
7. You'll see a connection string like:
   ```
   mongodb+srv://dreamlight_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
8. Click **"Copy"**

### Step 6: Prepare Your Connection String
1. Take the copied string
2. Replace `<password>` with your actual password (the one you saved earlier)
3. Add database name `dreamlight_production` after `.net/`

**Before:**
```
mongodb+srv://dreamlight_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**After:**
```
mongodb+srv://dreamlight_admin:YourActualPassword123@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

### Step 7: Add to .env File
Open your `.env` file and update:
```env
MONGODB_URI=mongodb+srv://dreamlight_admin:YourActualPassword123@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

✅ **MongoDB Atlas Setup Complete!**

---

## Part 2: Cloudinary Setup (3 minutes)

### Step 1: Create Account
1. Go to: **https://cloudinary.com/**
2. Click **"Sign Up Free"**
3. Fill in:
   - Email
   - Password
   - Choose **"I'm a developer"**
4. Click **"Create Account"**
5. Verify your email

### Step 2: Access Dashboard
1. After email verification, login
2. You'll be taken to the **Dashboard**
3. You'll see a section called **"Account Details"** or **"Product Environment Credentials"**

### Step 3: Copy Your Credentials
You'll see three important values:

```
Cloud name:  dxxxxxxxxx
API Key:     123456789012345
API Secret:  abcdefghijklmnopqrstuvwxyz
```

**Copy all three values!**

### Step 4: Add to .env File
Open your `.env` file and update:
```env
CLOUDINARY_CLOUD_NAME=dxxxxxxxxx
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz
```

### Step 5: (Optional) Create Upload Folders
1. In Cloudinary dashboard, go to **"Media Library"**
2. Click **"Create Folder"**
3. Create folder: `dreamlight`
4. Inside `dreamlight`, create two folders:
   - `services`
   - `gallery`

(The backend will create these automatically, but you can do it manually if you want)

✅ **Cloudinary Setup Complete!**

---

## Part 3: Your Complete .env File

After getting all credentials, your `.env` file should look like this:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb+srv://dreamlight_admin:YourPassword123@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=dreamlight_production_secret_key_2024_change_in_production
JWT_EXPIRE=7d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=dxxxxxxxxx
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Admin Default Credentials
ADMIN_EMAIL=admin@dreamlight.com
ADMIN_PASSWORD=Admin@123
```

---

## Part 4: Test Your Connections

### Test Everything at Once
```bash
npm run test:connection
```

You should see:
```
✅ MONGODB_URI is configured
✅ JWT_SECRET is configured
✅ CLOUDINARY_CLOUD_NAME is configured
✅ CLOUDINARY_API_KEY is configured
✅ CLOUDINARY_API_SECRET is configured

✅ MongoDB Connected Successfully!
✅ Cloudinary Connected Successfully!

🎉 All Connection Tests Passed!
```

### If Tests Fail

**MongoDB Connection Failed:**
- Double-check your password (no extra spaces)
- Verify IP is whitelisted (0.0.0.0/0)
- Check if cluster is active in Atlas dashboard
- Make sure you added database name after `.net/`

**Cloudinary Connection Failed:**
- Verify cloud name (no typos)
- Check API key and secret
- Make sure you copied from the correct section in dashboard

---

## 🎯 Quick Checklist

- [ ] MongoDB Atlas account created
- [ ] Cluster created (M0 Free tier)
- [ ] Database user created
- [ ] Password saved
- [ ] IP whitelisted (0.0.0.0/0)
- [ ] Connection string copied
- [ ] Password replaced in connection string
- [ ] Database name added to connection string
- [ ] MONGODB_URI updated in .env

- [ ] Cloudinary account created
- [ ] Email verified
- [ ] Cloud name copied
- [ ] API key copied
- [ ] API secret copied
- [ ] All three values added to .env

- [ ] Connection test passed
- [ ] Ready to start backend!

---

## 📸 Visual Guide

### MongoDB Atlas Dashboard
```
┌─────────────────────────────────────────┐
│  MongoDB Atlas                          │
├─────────────────────────────────────────┤
│  Database Deployments                   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  Cluster0                       │   │
│  │  M0 Sandbox                     │   │
│  │  [Connect] [Browse Collections] │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Click "Connect" → "Connect your app"  │
│  Copy connection string                │
└─────────────────────────────────────────┘
```

### Cloudinary Dashboard
```
┌─────────────────────────────────────────┐
│  Cloudinary Console                     │
├─────────────────────────────────────────┤
│  Product Environment Credentials        │
│                                         │
│  Cloud name:  dxxxxxxxxx    [Copy]     │
│  API Key:     123456789...  [Copy]     │
│  API Secret:  ************  [Copy]     │
│                                         │
│  Copy all three values!                │
└─────────────────────────────────────────┘
```

---

## 🚀 Next Steps

After getting your credentials:

1. **Update .env file** with all credentials
2. **Test connections**: `npm run test:connection`
3. **Create admin user**: `npm run seed:admin`
4. **Start server**: `npm run dev`
5. **Test API**: Open `http://localhost:5000`

---

## 💡 Pro Tips

1. **Keep credentials safe**: Never commit .env to Git
2. **Use strong passwords**: For production, use complex passwords
3. **Backup credentials**: Save them in a password manager
4. **Free tier limits**:
   - MongoDB Atlas: 512 MB storage
   - Cloudinary: 25 GB storage, 25 GB bandwidth/month
5. **For production**: Use environment-specific credentials

---

**You're all set! 🎉**

If you have any issues, run `npm run test:connection` to diagnose the problem.

