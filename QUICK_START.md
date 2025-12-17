# BOOKIT Quick Start

## Prerequisites Check
Before starting, ensure you have:
- ✅ Node.js 18+ installed
- ✅ PostgreSQL database available
- ✅ `.env` file configured

## One-Command Setup (Windows)
Run the PowerShell setup script:
```powershell
.\setup.ps1
```

## Manual Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client
```bash
npm run db:generate
```

### 3. Set Up Database
Make sure your `.env` file has the correct `DATABASE_URL`, then:

```bash
npm run db:push      # Create database tables
npm run db:seed      # Add sample data
```

### 4. Start Server
```bash
npm run dev
```

Visit: http://localhost:3000

## Test Credentials

**Admin Panel:**
- URL: http://localhost:3000/admin
- Email: `admin@bookit.am`
- Password: `password123`

**Driver Portal:**
- URL: http://localhost:3000/driver
- Email: `driver1@bookit.am` or `driver2@bookit.am`
- Password: `password123`

## Common Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:studio    # Open Prisma Studio (database GUI)
npm run lint         # Run ESLint
```



