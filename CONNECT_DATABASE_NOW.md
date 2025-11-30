# 🚀 Connect to Database - Quick Guide

## ⚡ **FASTEST WAY - Interactive Setup**

I've created an interactive setup script that will guide you through the process!

### Run this command:

```bash
npm run setup:db
```

This will:
1. ✅ Ask you to choose MongoDB option (Atlas or Local)
2. ✅ Guide you through getting the connection string
3. ✅ Test the connection
4. ✅ Automatically update your `.env` file
5. ✅ Tell you the next steps

---

## 📋 **Step-by-Step Instructions**

### Option 1: MongoDB Atlas (Cloud) - RECOMMENDED ⭐

**5-minute setup, no installation needed!**

#### Step 1: Create Account
1. Go to: **https://www.mongodb.com/cloud/atlas**
2. Click **"Try Free"** or **"Sign Up"**
3. Sign up with email, Google, or GitHub

#### Step 2: Create Free Cluster
1. Click **"Create"** or **"Build a Database"**
2. Choose **"M0 FREE"** (free tier)
3. Select any cloud provider (AWS/Google/Azure)
4. Choose region closest to you
5. Click **"Create"**
6. Wait 3-5 minutes

#### Step 3: Create Database User
1. Choose **"Username and Password"**
2. Username: `dreamlight_admin`
3. Click **"Autogenerate Secure Password"**
4. **COPY THE PASSWORD!** (you'll need it)
5. Click **"Create User"**

**Save these:**
```
Username: dreamlight_admin
Password: [the password you copied]
```

#### Step 4: Whitelist IP
1. Click **"Add My Current IP Address"**
2. Also add: **"Add IP Address"**
   - IP: `0.0.0.0/0`
   - Description: `Allow all for development`
3. Click **"Finish and Close"**

#### Step 5: Get Connection String
1. Click **"Connect"** button on your cluster
2. Choose **"Connect your application"**
3. Driver: **Node.js**, Version: **4.1 or later**
4. **Copy** the connection string

It looks like:
```
mongodb+srv://dreamlight_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

#### Step 6: Prepare Connection String
1. Replace `<password>` with your actual password
2. Add `/dreamlight_production` after `.net`

**Example:**
```
mongodb+srv://dreamlight_admin:MyPass123@cluster0.abc123.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

#### Step 7: Run Setup Script
```bash
npm run setup:db
```

Choose option **1** and paste your connection string!

---

### Option 2: Local MongoDB

**If you prefer to install MongoDB on your computer:**

#### Step 1: Download MongoDB
- **Windows:** https://www.mongodb.com/try/download/community
- **Mac:** `brew install mongodb-community@7.0`
- **Linux:** See `MONGODB_INSTALLATION.md`

#### Step 2: Install & Start
- **Windows:** Run installer, check "Install as Service"
- **Mac:** `brew services start mongodb-community@7.0`
- **Linux:** `sudo systemctl start mongod`

#### Step 3: Run Setup Script
```bash
npm run setup:db
```

Choose option **2** for local MongoDB!

---

## 🎯 **Quick Commands**

```bash
# Interactive database setup (RECOMMENDED)
npm run setup:db

# Test connection manually
npm run test:connection

# Create admin user (after DB is connected)
npm run seed:admin

# Start the server
npm run dev
```

---

## ✅ **What Happens After Setup**

Once you run `npm run setup:db` successfully:

1. ✅ Connection tested and working
2. ✅ `.env` file updated automatically
3. ✅ Ready to create admin user
4. ✅ Ready to start server

**Next commands:**
```bash
# Create admin user
npm run seed:admin

# Start server
npm run dev
```

---

## 🐛 **Troubleshooting**

### "Connection Failed" Error

**For MongoDB Atlas:**
- ✅ Check password (no extra spaces)
- ✅ Verify IP whitelist includes `0.0.0.0/0`
- ✅ Make sure cluster is active
- ✅ Database name added after `.net/`

**For Local MongoDB:**
- ✅ Is MongoDB installed?
- ✅ Is MongoDB service running?
- ✅ Check Services (Windows) or `brew services list` (Mac)

### "Module not found" Error
```bash
npm install
```

### Need More Help?
- **Detailed Atlas guide:** See `GET_CREDENTIALS.md` Part 1
- **Local installation:** See `MONGODB_INSTALLATION.md`
- **Manual setup:** See `SETUP_INSTRUCTIONS.md`

---

## 📸 **Visual Guide**

### MongoDB Atlas Dashboard
```
┌─────────────────────────────────────────┐
│  MongoDB Atlas                          │
├─────────────────────────────────────────┤
│  1. Create Account                      │
│  2. Create Free Cluster (M0)            │
│  3. Create Database User                │
│  4. Whitelist IP (0.0.0.0/0)           │
│  5. Get Connection String               │
│  6. Replace <password>                  │
│  7. Add /dreamlight_production          │
│  8. Run: npm run setup:db               │
└─────────────────────────────────────────┘
```

---

## 💡 **Pro Tips**

1. **Use MongoDB Atlas** - It's easier and free!
2. **Save your password** - You'll need it for the connection string
3. **Whitelist 0.0.0.0/0** - Allows access from anywhere (for development)
4. **Use the setup script** - It does everything automatically!

---

## 🎬 **Ready? Let's Do This!**

### The Absolute Fastest Way:

1. **Go to:** https://www.mongodb.com/cloud/atlas
2. **Sign up** (2 minutes)
3. **Create free cluster** (3 minutes)
4. **Get connection string** (1 minute)
5. **Run:**
   ```bash
   npm run setup:db
   ```
6. **Paste your connection string**
7. **Done!** ✅

---

## 📞 **Need Help?**

**I'm here to help!** Just tell me:

- "I'm stuck on step X" - I'll guide you
- "I have my connection string" - Paste it and I'll update your `.env`
- "I prefer local MongoDB" - I'll help you install it
- "Show me the manual way" - I'll walk you through it

---

## 🎯 **Current Status**

✅ Backend code ready  
✅ Packages installed  
✅ Setup script created  
⏳ **Next:** Connect to database  

**Run this now:**
```bash
npm run setup:db
```

---

**Let's get your database connected! 🚀**

Choose your option and run `npm run setup:db` or tell me which option you prefer and I'll guide you through it!

