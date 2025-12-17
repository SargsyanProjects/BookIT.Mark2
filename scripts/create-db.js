/**
 * Script to automatically create PostgreSQL database
 * This script attempts to create the database if it doesn't exist
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Parse DATABASE_URL from .env file
function getDatabaseConfig() {
  const envPath = path.join(__dirname, '..', '.env');
  
  if (!fs.existsSync(envPath)) {
    console.error('❌ .env file not found. Please create it first.');
    process.exit(1);
  }

  const envContent = fs.readFileSync(envPath, 'utf8');
  const dbUrlMatch = envContent.match(/DATABASE_URL\s*=\s*"([^"]+)"/);
  
  if (!dbUrlMatch) {
    console.error('❌ DATABASE_URL not found in .env file');
    process.exit(1);
  }

  const dbUrl = dbUrlMatch[1];
  
  // Parse the connection string
  // Format: postgresql://user:password@host:port/database?schema=public
  const urlPattern = /postgresql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/([^?]+)/;
  const match = dbUrl.match(urlPattern);
  
  if (!match) {
    console.error('❌ Invalid DATABASE_URL format');
    process.exit(1);
  }

  const [, user, password, host, port, database] = match;
  
  return {
    user,
    password,
    host,
    port: parseInt(port),
    database: 'postgres', // Connect to default postgres database to create our database
    targetDatabase: database
  };
}

async function createDatabase() {
  const config = getDatabaseConfig();
  
  console.log(`🔍 Attempting to create database: ${config.targetDatabase}`);
  console.log(`📡 Connecting to PostgreSQL at ${config.host}:${config.port}...`);

  // Connect to default postgres database
  const adminClient = new Client({
    user: config.user,
    password: config.password,
    host: config.host,
    port: config.port,
    database: 'postgres'
  });

  try {
    await adminClient.connect();
    console.log('✓ Connected to PostgreSQL server');

    // Check if database exists
    const checkResult = await adminClient.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [config.targetDatabase]
    );

    if (checkResult.rows.length > 0) {
      console.log(`✓ Database '${config.targetDatabase}' already exists`);
      await adminClient.end();
      return true;
    }

    // Create the database
    console.log(`📦 Creating database '${config.targetDatabase}'...`);
    await adminClient.query(`CREATE DATABASE "${config.targetDatabase}"`);
    console.log(`✓ Database '${config.targetDatabase}' created successfully`);
    
    await adminClient.end();
    return true;

  } catch (error) {
    await adminClient.end();
    
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Cannot connect to PostgreSQL server');
      console.error('   Make sure PostgreSQL is running and accessible');
      console.error('   Or use a cloud database service like Supabase (https://supabase.com)');
    } else if (error.code === '28P01') {
      console.error('❌ Authentication failed');
      console.error('   Please check your username and password in DATABASE_URL');
    } else if (error.code === '3D000') {
      console.error('❌ Cannot connect to default "postgres" database');
      console.error('   Please ensure PostgreSQL is properly installed');
    } else {
      console.error(`❌ Error: ${error.message}`);
    }
    
    console.error('\n💡 Alternative: Use a cloud database service:');
    console.error('   1. Sign up at https://supabase.com (free tier)');
    console.error('   2. Create a new project');
    console.error('   3. Copy the connection string to your .env file');
    
    return false;
  }
}

// Run if called directly
if (require.main === module) {
  createDatabase()
    .then(success => {
      process.exit(success ? 0 : 1);
    })
    .catch(error => {
      console.error('Unexpected error:', error);
      process.exit(1);
    });
}

module.exports = { createDatabase };




