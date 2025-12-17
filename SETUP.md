# BOOKIT Setup Guide

## Step 1: Install Node.js
Download and install Node.js (v18 or higher) from: https://nodejs.org/

After installation, restart your terminal/command prompt.

## Step 2: Verify Installation
```bash
node --version
npm --version
```

## Step 3: Install Dependencies
```bash
npm install
```

## Step 4: Set Up PostgreSQL Database

### Option A: Install PostgreSQL locally
1. Download from: https://www.postgresql.org/download/windows/
2. Install and note your password
3. Create a database named `bookit`

### Option B: Use a cloud database (e.g., Supabase, Neon)
1. Create a free account
2. Create a new project
3. Copy the connection string
4. Update `.env` file with your DATABASE_URL

## Step 5: Update .env File
Edit the `.env` file in the project root and update:
- `DATABASE_URL` - Your PostgreSQL connection string
- `JWT_SECRET` - Change to a secure random string (at least 32 characters)

## Step 6: Set Up Database Schema
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

## Step 7: Start Development Server
```bash
npm run dev
```

The application will be available at: http://localhost:3000

## Default Login Credentials

After seeding:

**Admin:**
- Email: `admin@bookit.am`
- Password: `password123`

**Driver 1:**
- Email: `driver1@bookit.am`
- Password: `password123`

**Driver 2:**
- Email: `driver2@bookit.am`
- Password: `password123`

## Troubleshooting

### npm/node not found
- Make sure Node.js is installed
- Restart your terminal after installation
- Check that Node.js is added to PATH

### Database connection errors
- Verify PostgreSQL is running
- Check DATABASE_URL in .env file
- Ensure database `bookit` exists

### Port 3000 already in use
- Stop other applications using port 3000
- Or change port: `PORT=3001 npm run dev`



