import mongoose from 'mongoose';
import dotenv from 'dotenv';
import readline from 'readline';
import fs from 'fs';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🎬 Dream Light Production - Database Setup\n');
console.log('═══════════════════════════════════════════════════════\n');

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function testConnection(uri) {
  try {
    console.log('\n🔍 Testing connection...');
    await mongoose.connect(uri);
    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📍 Host: ${mongoose.connection.host}`);
    console.log(`📁 Database: ${mongoose.connection.name}`);
    await mongoose.connection.close();
    return true;
  } catch (error) {
    console.log('❌ Connection Failed!');
    console.log(`Error: ${error.message}`);
    return false;
  }
}

function updateEnvFile(mongoUri) {
  try {
    let envContent = fs.readFileSync('.env', 'utf8');
    
    // Update MONGO_URI
    envContent = envContent.replace(
      /MONGO_URI=.*/,
      `MONGO_URI=${mongoUri}`
    );
    
    // Update MONGODB_URI
    envContent = envContent.replace(
      /MONGODB_URI=.*/,
      `MONGODB_URI=${mongoUri}`
    );
    
    fs.writeFileSync('.env', envContent);
    console.log('✅ .env file updated successfully!');
    return true;
  } catch (error) {
    console.log('❌ Error updating .env file:', error.message);
    return false;
  }
}

async function main() {
  console.log('Choose your MongoDB option:\n');
  console.log('1. MongoDB Atlas (Cloud) - Recommended');
  console.log('2. Local MongoDB');
  console.log('3. I already have a connection string\n');
  
  const choice = await question('Enter your choice (1, 2, or 3): ');
  
  let mongoUri = '';
  
  if (choice === '1') {
    console.log('\n📚 MongoDB Atlas Setup:\n');
    console.log('1. Go to: https://www.mongodb.com/cloud/atlas');
    console.log('2. Sign up for free');
    console.log('3. Create a free cluster (M0)');
    console.log('4. Create database user and save password');
    console.log('5. Whitelist IP: 0.0.0.0/0');
    console.log('6. Get connection string\n');
    console.log('Your connection string should look like:');
    console.log('mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dreamlight_production?retryWrites=true&w=majority\n');
    
    mongoUri = await question('Paste your MongoDB Atlas connection string: ');
    
    // Ensure database name is included
    if (!mongoUri.includes('dreamlight_production')) {
      console.log('\n⚠️  Adding database name to connection string...');
      mongoUri = mongoUri.replace('.net/', '.net/dreamlight_production');
      if (!mongoUri.includes('dreamlight_production')) {
        mongoUri = mongoUri.replace('.net', '.net/dreamlight_production');
      }
    }
    
  } else if (choice === '2') {
    console.log('\n💻 Local MongoDB Setup:\n');
    console.log('Make sure MongoDB is installed and running on your computer.');
    console.log('Download from: https://www.mongodb.com/try/download/community\n');
    
    const useDefault = await question('Use default local connection? (yes/no): ');
    
    if (useDefault.toLowerCase() === 'yes' || useDefault.toLowerCase() === 'y') {
      mongoUri = 'mongodb://localhost:27017/dreamlight_production';
    } else {
      mongoUri = await question('Enter your MongoDB connection string: ');
    }
    
  } else if (choice === '3') {
    mongoUri = await question('Paste your MongoDB connection string: ');
  } else {
    console.log('❌ Invalid choice!');
    rl.close();
    process.exit(1);
  }
  
  // Test the connection
  const connected = await testConnection(mongoUri);
  
  if (connected) {
    console.log('\n💾 Saving to .env file...');
    const saved = updateEnvFile(mongoUri);
    
    if (saved) {
      console.log('\n🎉 Database setup complete!\n');
      console.log('Next steps:');
      console.log('1. Run: npm run seed:admin (to create admin user)');
      console.log('2. Run: npm run dev (to start the server)\n');
    }
  } else {
    console.log('\n❌ Setup failed. Please check your connection string and try again.\n');
    console.log('Troubleshooting:');
    console.log('- For Atlas: Check password, IP whitelist (0.0.0.0/0)');
    console.log('- For Local: Make sure MongoDB service is running');
    console.log('- See GET_CREDENTIALS.md for detailed help\n');
  }
  
  rl.close();
}

main().catch(error => {
  console.error('Error:', error);
  rl.close();
  process.exit(1);
});

