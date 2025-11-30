# 🗄️ MongoDB Installation Guide

## Choose Your Option

You have **TWO options** for MongoDB:

1. **MongoDB Atlas (Cloud)** - ⭐ **RECOMMENDED** - No installation needed, free tier available
2. **Local MongoDB** - Install on your computer

---

## Option 1: MongoDB Atlas (Cloud) - RECOMMENDED ✅

### Why Choose Atlas?
- ✅ No installation required
- ✅ Free tier (512 MB storage)
- ✅ Automatic backups
- ✅ Works from anywhere
- ✅ Easy to scale
- ✅ No maintenance needed

### Setup Steps (5 minutes)

**Follow the detailed guide in `GET_CREDENTIALS.md`**

Quick summary:
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a free cluster (M0)
4. Create database user
5. Whitelist IP (0.0.0.0/0 for development)
6. Get connection string
7. Update `.env` file

**Your connection string will look like:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

**Update `.env` file:**
```env
MONGO_URI=mongodb+srv://username:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

✅ **Done! No installation needed!**

---

## Option 2: Local MongoDB Installation

### For Windows 🪟

#### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (7.0 or higher)
   - Platform: Windows
   - Package: MSI
3. Click **Download**

#### Step 2: Install MongoDB
1. Run the downloaded `.msi` file
2. Choose **"Complete"** installation
3. **Important:** Check **"Install MongoDB as a Service"**
4. **Important:** Check **"Install MongoDB Compass"** (GUI tool)
5. Click **Next** → **Install**
6. Wait for installation to complete

#### Step 3: Verify Installation
Open Command Prompt or PowerShell:
```bash
mongod --version
```

You should see version information.

#### Step 4: Start MongoDB Service
MongoDB should start automatically. To verify:

**Using Services:**
1. Press `Win + R`
2. Type `services.msc`
3. Look for **"MongoDB Server"**
4. Status should be **"Running"**

**Or using Command Prompt (as Administrator):**
```bash
net start MongoDB
```

#### Step 5: Update .env File
```env
MONGO_URI=mongodb://localhost:27017/dreamlight_production
```

#### Step 6: Test Connection
```bash
npm run test:connection
```

---

### For macOS 🍎

#### Step 1: Install Homebrew (if not installed)
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### Step 2: Install MongoDB
```bash
# Tap MongoDB formula
brew tap mongodb/brew

# Install MongoDB Community Edition
brew install mongodb-community@7.0
```

#### Step 3: Start MongoDB
```bash
# Start MongoDB service
brew services start mongodb-community@7.0
```

#### Step 4: Verify MongoDB is Running
```bash
# Check if MongoDB is running
brew services list | grep mongodb
```

You should see `mongodb-community` with status `started`.

#### Step 5: Update .env File
```env
MONGO_URI=mongodb://localhost:27017/dreamlight_production
```

#### Step 6: Test Connection
```bash
npm run test:connection
```

---

### For Linux (Ubuntu/Debian) 🐧

#### Step 1: Import MongoDB GPG Key
```bash
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg \
   --dearmor
```

#### Step 2: Add MongoDB Repository
```bash
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
```

#### Step 3: Update Package Database
```bash
sudo apt-get update
```

#### Step 4: Install MongoDB
```bash
sudo apt-get install -y mongodb-org
```

#### Step 5: Start MongoDB
```bash
# Start MongoDB service
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod
```

#### Step 6: Verify MongoDB is Running
```bash
sudo systemctl status mongod
```

You should see `active (running)`.

#### Step 7: Update .env File
```env
MONGO_URI=mongodb://localhost:27017/dreamlight_production
```

#### Step 8: Test Connection
```bash
npm run test:connection
```

---

## Verify MongoDB Installation

### Method 1: Using MongoDB Compass (GUI)
1. Open **MongoDB Compass** (installed with MongoDB)
2. Connection string: `mongodb://localhost:27017`
3. Click **Connect**
4. You should see databases listed

### Method 2: Using Command Line
```bash
# Open MongoDB shell
mongosh

# Or for older versions
mongo
```

You should see:
```
Current Mongosh Log ID: ...
Connecting to: mongodb://127.0.0.1:27017
Using MongoDB: 7.0.x
```

Type `exit` to quit.

### Method 3: Using Your Backend
```bash
# In your Backend folder
npm run test:connection
```

You should see:
```
✅ MongoDB Connected Successfully!
📍 Host: localhost
📁 Database: dreamlight_production
```

---

## Update Your .env File

### For MongoDB Atlas (Cloud):
```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

### For Local MongoDB:
```env
MONGO_URI=mongodb://localhost:27017/dreamlight_production
```

---

## Common Issues & Solutions

### Issue 1: "MongoDB service not starting" (Windows)
**Solution:**
```bash
# Run as Administrator
net start MongoDB
```

Or:
1. Open Services (`services.msc`)
2. Find "MongoDB Server"
3. Right-click → Start

### Issue 2: "Connection refused" (All platforms)
**Solution:**
- Check if MongoDB is running
- Windows: Check Services
- Mac: `brew services list`
- Linux: `sudo systemctl status mongod`

### Issue 3: "mongod command not found"
**Solution:**
- Add MongoDB to PATH
- Windows: Add `C:\Program Files\MongoDB\Server\7.0\bin` to PATH
- Mac/Linux: Reinstall using package manager

### Issue 4: Port 27017 already in use
**Solution:**
```bash
# Find process using port 27017
# Windows:
netstat -ano | findstr :27017

# Mac/Linux:
lsof -i :27017

# Kill the process or use different port
```

---

## MongoDB Compass (GUI Tool)

MongoDB Compass is a visual tool to manage your database.

### Install Compass
- **Windows/Mac:** Installed automatically with MongoDB
- **Standalone:** Download from https://www.mongodb.com/try/download/compass

### Connect to Database
1. Open MongoDB Compass
2. Connection string:
   - Local: `mongodb://localhost:27017`
   - Atlas: Your Atlas connection string
3. Click **Connect**

### View Your Data
- See all databases
- Browse collections
- View documents
- Run queries

---

## Quick Commands Reference

### Windows
```bash
# Start MongoDB
net start MongoDB

# Stop MongoDB
net stop MongoDB

# Check status
sc query MongoDB
```

### macOS
```bash
# Start MongoDB
brew services start mongodb-community@7.0

# Stop MongoDB
brew services stop mongodb-community@7.0

# Restart MongoDB
brew services restart mongodb-community@7.0
```

### Linux
```bash
# Start MongoDB
sudo systemctl start mongod

# Stop MongoDB
sudo systemctl stop mongod

# Restart MongoDB
sudo systemctl restart mongod

# Check status
sudo systemctl status mongod
```

---

## Recommendation

**For Development:** Use **MongoDB Atlas** (cloud)
- No installation hassle
- Works immediately
- Free tier is sufficient
- Easy to share with team

**For Production:** Use **MongoDB Atlas** or managed service
- Better security
- Automatic backups
- Scalability
- Professional support

**For Learning/Offline:** Use **Local MongoDB**
- Works without internet
- Full control
- No data limits

---

## Next Steps After Installation

1. **Test Connection:**
   ```bash
   npm run test:connection
   ```

2. **Create Admin User:**
   ```bash
   npm run seed:admin
   ```

3. **Start Backend:**
   ```bash
   npm run dev
   ```

4. **Verify in Browser:**
   ```
   http://localhost:5000
   ```

---

## ✅ Installation Checklist

- [ ] MongoDB installed (or Atlas account created)
- [ ] MongoDB service running
- [ ] Connection string obtained
- [ ] `.env` file updated with `MONGO_URI`
- [ ] Connection test passed (`npm run test:connection`)
- [ ] MongoDB Compass installed (optional)
- [ ] Can connect to database

---

**You're ready to go! 🚀**

Choose the option that works best for you and follow the steps above.

