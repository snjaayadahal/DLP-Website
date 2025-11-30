import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';

dotenv.config();

console.log('\n🔍 Testing Dream Light Production Backend Connections...\n');

// Test 1: Environment Variables
console.log('📋 Step 1: Checking Environment Variables...');
const requiredEnvVars = [
  'JWT_SECRET',
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
];

let envCheckPassed = true;

// Check MongoDB URI (either MONGO_URI or MONGODB_URI)
const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
if (!mongoUri || mongoUri.includes('your_') || mongoUri.includes('username:password')) {
  console.log(`   ❌ MONGO_URI or MONGODB_URI is not configured`);
  envCheckPassed = false;
} else {
  console.log(`   ✅ MONGO_URI is configured`);
}

requiredEnvVars.forEach((varName) => {
  if (!process.env[varName] || process.env[varName].includes('your_')) {
    console.log(`   ❌ ${varName} is not configured`);
    envCheckPassed = false;
  } else {
    console.log(`   ✅ ${varName} is configured`);
  }
});

if (!envCheckPassed) {
  console.log('\n⚠️  Please update your .env file with actual credentials');
  console.log('   See SETUP_INSTRUCTIONS.md for help\n');
  process.exit(1);
}

// Test 2: MongoDB Connection
console.log('\n📊 Step 2: Testing MongoDB Connection...');
try {
  const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
  await mongoose.connect(mongoUri);
  console.log('   MongoDB Connected Successfully');
  console.log('   ✅ MongoDB Connected Successfully!');
  console.log(`   📍 Host: ${mongoose.connection.host}`);
  console.log(`   📁 Database: ${mongoose.connection.name}`);
  await mongoose.connection.close();
} catch (error) {
  console.log('   Error connecting to MongoDB:', error);
  console.log('   ❌ MongoDB Connection Failed!');
  console.log(`   Error: ${error.message}`);
  console.log('\n   Troubleshooting:');
  console.log('   - Check your MONGO_URI in .env file');
  console.log('   - For Atlas: Verify password and IP whitelist');
  console.log('   - For local: Make sure MongoDB is running');
  console.log('   - See MONGODB_INSTALLATION.md for installation help\n');
  process.exit(1);
}

// Test 3: Cloudinary Configuration
console.log('\n☁️  Step 3: Testing Cloudinary Configuration...');
try {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  // Test API connection
  const result = await cloudinary.api.ping();
  console.log('   ✅ Cloudinary Connected Successfully!');
  console.log(`   ☁️  Cloud Name: ${process.env.CLOUDINARY_CLOUD_NAME}`);
  console.log(`   📡 Status: ${result.status}`);
} catch (error) {
  console.log('   ❌ Cloudinary Connection Failed!');
  console.log(`   Error: ${error.message}`);
  console.log('\n   Troubleshooting:');
  console.log('   - Check your Cloudinary credentials in .env file');
  console.log('   - Verify cloud name, API key, and API secret');
  console.log('   - Get credentials from https://cloudinary.com/console\n');
  process.exit(1);
}

// Test 4: JWT Secret
console.log('\n🔐 Step 4: Checking JWT Configuration...');
if (process.env.JWT_SECRET.length < 32) {
  console.log('   ⚠️  JWT_SECRET is too short (should be at least 32 characters)');
  console.log('   Consider using a stronger secret for production');
} else {
  console.log('   ✅ JWT_SECRET is configured properly');
}
console.log(`   ⏰ Token Expiration: ${process.env.JWT_EXPIRE}`);

// Test 5: Port Configuration
console.log('\n🌐 Step 5: Checking Server Configuration...');
console.log(`   ✅ Server Port: ${process.env.PORT || 5000}`);
console.log(`   ✅ Environment: ${process.env.NODE_ENV || 'development'}`);
console.log(`   ✅ Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);

// Summary
console.log('\n' + '='.repeat(60));
console.log('🎉 All Connection Tests Passed!');
console.log('='.repeat(60));
console.log('\n✅ Your backend is ready to run!');
console.log('\nNext steps:');
console.log('   1. Create admin user: npm run seed:admin');
console.log('   2. Start server: npm run dev');
console.log('   3. Test API: http://localhost:5000');
console.log('\n📚 For more help, see:');
console.log('   - SETUP_INSTRUCTIONS.md');
console.log('   - DATABASE_FRONTEND_CONNECTION.md');
console.log('   - API_DOCUMENTATION.md\n');

process.exit(0);

