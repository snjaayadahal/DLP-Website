# 🚀 START HERE - Dream Light Production Backend

## Welcome! Let's Get You Started in 3 Steps

---

## ⚡ STEP 1: Install MongoDB

You have **2 options**. Choose one:

### Option A: MongoDB Atlas (Cloud) - ⭐ RECOMMENDED
**No installation needed! Just sign up online.**

1. Open **`GET_CREDENTIALS.md`** → Follow **Part 1**
2. You'll get a connection string like:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dreamlight_production
   ```
3. Copy it for Step 2

**Time: 5 minutes**

---

### Option B: Install MongoDB Locally
**Install MongoDB on your computer.**

1. Open **`MONGODB_INSTALLATION.md`**
2. Follow instructions for your operating system:
   - Windows 🪟
   - macOS 🍎
   - Linux 🐧
3. Your connection string will be:
   ```
   mongodb://localhost:27017/dreamlight_production
   ```

**Time: 10 minutes**

---

## ⚡ STEP 2: Get Cloudinary Credentials

**For image/video uploads**

1. Open **`GET_CREDENTIALS.md`** → Follow **Part 2**
2. Sign up at https://cloudinary.com/
3. Copy these 3 values from dashboard:
   - Cloud Name
   - API Key
   - API Secret

**Time: 3 minutes**

---

## ⚡ STEP 3: Configure & Run

### 3.1 Update .env File

Open the **`.env`** file in this folder and replace:

```env
# Replace with your MongoDB connection string
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dreamlight_production

# Replace with your Cloudinary credentials
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

### 3.2 Test Your Connections

Open terminal in this folder and run:

```bash
npm run test:connection
```

**Expected output:**
```
✅ MONGO_URI is configured
✅ JWT_SECRET is configured
✅ CLOUDINARY_CLOUD_NAME is configured
✅ CLOUDINARY_API_KEY is configured
✅ CLOUDINARY_API_SECRET is configured

MongoDB Connected Successfully
✅ MongoDB Connected Successfully!
✅ Cloudinary Connected Successfully!

🎉 All Connection Tests Passed!
```

### 3.3 Create Admin User

```bash
npm run seed:admin
```

**Expected output:**
```
✅ Admin user created successfully!
📧 Email: admin@dreamlight.com
🔑 Password: Admin@123
```

**Save these credentials!**

### 3.4 Start the Backend

```bash
npm run dev
```

**Expected output:**
```
MongoDB Connected Successfully
✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
📊 Database: dreamlight_production
🚀 Server running on port 5000
```

### 3.5 Test in Browser

Open your browser and go to:
```
http://localhost:5000
```

**You should see:**
```json
{
  "success": true,
  "message": "🎬 Dream Light Production API is running!",
  "version": "1.0.0"
}
```

---

## ✅ Success! What's Next?

### Test Your API

**Option 1: Use Postman**
1. Import **`POSTMAN_COLLECTION.json`**
2. Test all endpoints

**Option 2: Use Browser Console**
```javascript
// Test login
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

### Connect Your Frontend

See **`DATABASE_FRONTEND_CONNECTION.md`** → Part 3

---

## 📚 Documentation Quick Links

| File | What's Inside |
|------|---------------|
| **`MONGODB_INSTALLATION.md`** | Install MongoDB locally |
| **`GET_CREDENTIALS.md`** | Get MongoDB Atlas & Cloudinary credentials |
| **`SETUP_INSTRUCTIONS.md`** | Complete setup guide |
| **`API_DOCUMENTATION.md`** | All 27 API endpoints |
| **`FRONTEND_INTEGRATION.md`** | Connect your frontend |
| **`QUICK_REFERENCE.md`** | Quick command reference |
| **`DEPLOYMENT_GUIDE.md`** | Deploy to production |

---

## 🐛 Having Issues?

### MongoDB Connection Failed
```bash
# Check your MONGO_URI in .env file
# Make sure you replaced username and password
# For Atlas: Check IP whitelist (0.0.0.0/0)
# For local: Make sure MongoDB is running
```

See **`MONGODB_INSTALLATION.md`** for help.

### Cloudinary Connection Failed
```bash
# Check your credentials in .env file
# Make sure you copied them correctly
# No extra spaces or quotes
```

See **`GET_CREDENTIALS.md`** Part 2.

### Port 5000 Already in Use
```env
# In .env file, change:
PORT=5001
```

### Need More Help?
Run the connection test to diagnose:
```bash
npm run test:connection
```

---

## 🎯 Quick Command Reference

```bash
# Test connections
npm run test:connection

# Create admin user
npm run seed:admin

# Start development server
npm run dev

# Start production server
npm start
```

---

## 📞 Support

**Stuck on a step?**

1. **MongoDB setup** → See `MONGODB_INSTALLATION.md`
2. **Getting credentials** → See `GET_CREDENTIALS.md`
3. **Connection issues** → Run `npm run test:connection`
4. **API questions** → See `API_DOCUMENTATION.md`
5. **Frontend connection** → See `DATABASE_FRONTEND_CONNECTION.md`

---

## 🎉 You're All Set!

Once you complete the 3 steps above, you'll have:

✅ MongoDB database connected  
✅ Cloudinary file storage ready  
✅ Backend server running  
✅ Admin account created  
✅ 27 API endpoints ready to use  
✅ Ready to connect frontend  

**Happy Coding! 🚀**

---

## 📋 Quick Checklist

- [ ] MongoDB installed or Atlas account created
- [ ] Cloudinary account created
- [ ] `.env` file updated with credentials
- [ ] `npm run test:connection` passed
- [ ] `npm run seed:admin` completed
- [ ] `npm run dev` running
- [ ] Browser shows API running at http://localhost:5000
- [ ] Admin credentials saved

**All checked? You're ready to build! 🎬✨**

