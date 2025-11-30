# 🚀 Deployment Guide - Dream Light Production Backend

## Deployment Options

### Option 1: Heroku (Recommended for Beginners)
### Option 2: Railway
### Option 3: Render
### Option 4: DigitalOcean/AWS/Azure

---

## 📋 Pre-Deployment Checklist

- [ ] MongoDB Atlas account created
- [ ] Cloudinary account configured
- [ ] Environment variables ready
- [ ] Code tested locally
- [ ] Git repository initialized

---

## 🌐 Option 1: Deploy to Heroku

### Step 1: Install Heroku CLI
```bash
# Download from https://devcenter.heroku.com/articles/heroku-cli
# Or use npm
npm install -g heroku
```

### Step 2: Login to Heroku
```bash
heroku login
```

### Step 3: Create Heroku App
```bash
heroku create dreamlight-production-api
```

### Step 4: Set Environment Variables
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI="your_mongodb_atlas_connection_string"
heroku config:set JWT_SECRET="your_strong_secret_key"
heroku config:set JWT_EXPIRE="7d"
heroku config:set CLOUDINARY_CLOUD_NAME="your_cloud_name"
heroku config:set CLOUDINARY_API_KEY="your_api_key"
heroku config:set CLOUDINARY_API_SECRET="your_api_secret"
heroku config:set FRONTEND_URL="https://your-frontend-domain.com"
heroku config:set ADMIN_EMAIL="admin@dreamlight.com"
heroku config:set ADMIN_PASSWORD="YourStrongPassword123"
```

### Step 5: Deploy
```bash
git add .
git commit -m "Ready for deployment"
git push heroku main
```

### Step 6: Create Admin User
```bash
heroku run npm run seed:admin
```

### Step 7: Open Your App
```bash
heroku open
```

Your API will be available at: `https://dreamlight-production-api.herokuapp.com`

---

## 🚂 Option 2: Deploy to Railway

### Step 1: Install Railway CLI
```bash
npm install -g @railway/cli
```

### Step 2: Login
```bash
railway login
```

### Step 3: Initialize Project
```bash
railway init
```

### Step 4: Add Environment Variables
Go to Railway dashboard → Your Project → Variables

Add all environment variables:
```
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_strong_secret_key
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=https://your-frontend-domain.com
ADMIN_EMAIL=admin@dreamlight.com
ADMIN_PASSWORD=YourStrongPassword123
```

### Step 5: Deploy
```bash
railway up
```

### Step 6: Create Admin User
```bash
railway run npm run seed:admin
```

---

## 🎨 Option 3: Deploy to Render

### Step 1: Create Account
Go to [render.com](https://render.com) and sign up

### Step 2: Create New Web Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name**: dreamlight-production-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### Step 3: Add Environment Variables
In Render dashboard, add all environment variables:
```
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_strong_secret_key
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=https://your-frontend-domain.com
ADMIN_EMAIL=admin@dreamlight.com
ADMIN_PASSWORD=YourStrongPassword123
```

### Step 4: Deploy
Click "Create Web Service" - Render will automatically deploy

### Step 5: Create Admin User
Use Render Shell to run:
```bash
npm run seed:admin
```

---

## 🗄️ MongoDB Atlas Setup

### Step 1: Create Account
Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

### Step 2: Create Cluster
1. Click "Build a Database"
2. Choose FREE tier (M0)
3. Select region closest to your users
4. Click "Create Cluster"

### Step 3: Create Database User
1. Security → Database Access
2. Add New Database User
3. Choose Password authentication
4. Save username and password

### Step 4: Whitelist IP Address
1. Security → Network Access
2. Add IP Address
3. Choose "Allow Access from Anywhere" (0.0.0.0/0)
4. Confirm

### Step 5: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with `dreamlight_production`

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority
```

---

## ☁️ Cloudinary Setup (Already Done)

Your Cloudinary is already configured. Just make sure you have:
- Cloud Name
- API Key
- API Secret

These should be set in your deployment environment variables.

---

## 🔐 Security Best Practices

### 1. Strong JWT Secret
Generate a strong secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 2. Change Admin Password
After first deployment, login and change the admin password immediately.

### 3. Environment Variables
Never commit `.env` file to Git. Always use platform-specific environment variable settings.

### 4. CORS Configuration
Update `FRONTEND_URL` to your actual frontend domain:
```
FRONTEND_URL=https://dreamlight-production.com
```

### 5. HTTPS Only
Ensure your deployment platform uses HTTPS (most do by default).

---

## 📊 Post-Deployment Testing

### 1. Health Check
```bash
curl https://your-api-domain.com
```

Expected response:
```json
{
  "success": true,
  "message": "🎬 Dream Light Production API is running!"
}
```

### 2. Test Login
```bash
curl -X POST https://your-api-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dreamlight.com","password":"YourPassword"}'
```

### 3. Test Protected Route
```bash
curl https://your-api-domain.com/api/admin/stats \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🔄 Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "dreamlight-production-api"
          heroku_email: "your-email@example.com"
```

---

## 🐛 Troubleshooting

### Application Error
Check logs:
```bash
# Heroku
heroku logs --tail

# Railway
railway logs

# Render
Check logs in dashboard
```

### Database Connection Failed
- Verify MongoDB Atlas connection string
- Check if IP is whitelisted
- Verify database user credentials

### Cloudinary Upload Failed
- Verify Cloudinary credentials
- Check API key and secret
- Ensure cloud name is correct

### CORS Error
- Update `FRONTEND_URL` environment variable
- Ensure frontend domain is correct
- Check CORS configuration in server.js

---

## 📱 Update Frontend

After deployment, update your frontend API URL:

```javascript
// In your frontend .env file
REACT_APP_API_URL=https://your-api-domain.com/api
```

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] IP whitelisted
- [ ] Cloudinary configured
- [ ] Environment variables set
- [ ] Code deployed
- [ ] Admin user created
- [ ] Health check passed
- [ ] Login tested
- [ ] Frontend connected
- [ ] CORS configured
- [ ] HTTPS enabled

---

## 🎉 You're Live!

Your Dream Light Production backend is now deployed and ready to serve your frontend application!

### Next Steps:
1. Test all API endpoints
2. Create initial services and gallery items
3. Connect your frontend
4. Monitor logs for any issues
5. Set up monitoring (optional)

---

**Congratulations on your deployment! 🚀**

