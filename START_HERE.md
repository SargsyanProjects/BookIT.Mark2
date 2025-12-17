# 🚀 BOOKIT - Start Here

## Current Status

✅ **Application Code:** Complete and ready  
⏳ **Node.js:** Needs to be installed  
⏳ **Database:** Needs to be configured  
⏳ **Dependencies:** Will install after Node.js  

## What's Been Created

Your BOOKIT application is fully built with:
- ✅ Complete Next.js application
- ✅ All pages and components
- ✅ Authentication system
- ✅ Admin panel
- ✅ User dashboard
- ✅ Driver portal
- ✅ Database schema
- ✅ Seed data script

## Next Steps

### 1. Install Node.js (REQUIRED)

**This is the first step you must complete:**

📖 See detailed instructions in: `INSTALL_NODEJS.md`

**Quick version:**
1. Download from https://nodejs.org/ (LTS version)
2. Install with default settings
3. Restart your terminal
4. Verify with: `node --version`

### 2. Set Up Database

You need a PostgreSQL database. Options:

**Option A: Local PostgreSQL**
- Install from https://www.postgresql.org/download/windows/
- Create database: `bookit`

**Option B: Cloud Database (Easier)**
- Sign up at https://supabase.com (free tier available)
- Create new project
- Copy connection string to `.env` file

### 3. Configure Environment

Create `.env` file in project root (I've prepared a template, but you'll need to create it manually):

```env
DATABASE_URL="postgresql://user:password@localhost:5432/bookit?schema=public"
JWT_SECRET="bookit-super-secret-jwt-key-change-in-production-min-32-chars"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Update `DATABASE_URL` with your actual database connection string.

### 4. Run Setup

After Node.js is installed, run:

**Windows PowerShell:**
```powershell
.\setup.ps1
```

**Or manually:**
```bash
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

## Test Credentials

After seeding the database:

**Admin:**
- URL: http://localhost:3000/admin
- Email: `admin@bookit.am`
- Password: `password123`

**Driver:**
- URL: http://localhost:3000/driver
- Email: `driver1@bookit.am`
- Password: `password123`

## Need Help?

- See `SETUP.md` for detailed setup instructions
- See `QUICK_START.md` for quick reference
- See `README.md` for full documentation

---

**Once Node.js is installed, let me know and I can help you complete the setup!**



