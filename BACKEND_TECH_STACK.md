# Backend Technology Stack - BOOKIT Project

## Core Framework & Runtime

### **Framework**
- **Next.js 14.1.0** - Full-stack React framework
  - **API Routes** - Serverless API endpoints
  - **Route Handlers** - HTTP method handlers (GET, POST, PATCH, DELETE)
  - **Server Components** - Server-side rendering
  - **Middleware** - Request/response interception

### **Runtime**
- **Node.js** - JavaScript runtime environment
- **TypeScript 5** - Type-safe backend code

---

## Database & ORM

### **Database**
- **PostgreSQL** - Relational database management system
  - ACID compliance
  - Relational data integrity
  - Complex queries support

### **ORM (Object-Relational Mapping)**
- **Prisma 5.7.1** - Next-generation ORM
  - Type-safe database client
  - Schema migrations
  - Database introspection
  - Query builder
  - Connection pooling (singleton pattern)

### **Database Client**
- **@prisma/client 5.7.1** - Prisma's generated client
- **pg 8.16.3** - PostgreSQL driver (dev dependency)

---

## Authentication & Authorization

### **Authentication Libraries**
- **jsonwebtoken 9.0.2** - JWT token generation and verification
  - Token-based authentication
  - 7-day token expiration
  - Secure token signing

- **bcryptjs 2.4.3** - Password hashing
  - Salt rounds: 12
  - Secure password storage
  - Password verification

### **Authentication Flow**
1. **Registration** - Hash password → Create user → Generate JWT → Set cookie
2. **Login** - Verify credentials → Generate JWT → Set cookie
3. **Authorization** - Verify JWT from cookie → Check user role → Grant/deny access

### **Authorization System**
- **Role-Based Access Control (RBAC)**
  - Roles: `USER`, `ADMIN`, `DRIVER`
  - Route-level authorization
  - Resource-level permissions

---

## API Architecture

### **API Route Structure**
```
app/api/
├── auth/              # Authentication endpoints
│   ├── login/         # POST - User login
│   ├── register/      # POST - User registration
│   ├── logout/        # POST - User logout
│   └── me/            # GET - Current user info
├── bookings/          # Booking endpoints
│   ├── tour/          # POST - Book a tour
│   └── transfer/      # POST - Book a transfer
├── orders/            # Order management
│   └── [id]/
│       ├── status/    # PATCH - Update order status
│       └── assign/    # POST - Assign driver to order
├── admin/             # Admin endpoints
│   ├── tours/         # CRUD operations for tours
│   ├── banners/       # CRUD operations for banners
│   ├── users/         # CRUD operations for users
│   ├── drivers/       # CRUD operations for drivers
│   ├── hotels/        # CRUD operations for hotels
│   ├── transfers/     # Transfer route management
│   └── charts/        # GET - Analytics data
├── drivers/           # Driver endpoints
│   └── [id]/availability/  # PATCH - Update availability
├── transfers/         # Transfer endpoints
│   ├── routes/        # GET - Get transfer routes
│   └── routes-with-hotels/  # GET - Get routes including hotels
└── google/            # Google API integration
    └── places/        # GET - Google Places API
```

### **HTTP Methods Used**
- **GET** - Retrieve data
- **POST** - Create resources
- **PATCH** - Update resources
- **DELETE** - Remove resources

---

## Data Validation

### **Validation Library**
- **zod 3.22.4** - Schema validation
  - Request body validation
  - Type-safe schemas
  - Error handling
  - API input sanitization

### **Validation Schemas**
- User registration/login
- Tour/transfer bookings
- Order status updates
- Admin CRUD operations
- Hotel management
- Transfer pricing

---

## Business Logic

### **Order Management**
- **Order Status Transitions** - State machine for order lifecycle
  - Statuses: `PENDING`, `CONFIRMED`, `ASSIGNED`, `IN_PROGRESS`, `COMPLETED`, `CANCELED`
  - Status history tracking
  - Role-based transition rules

### **Distance Calculation**
- **Haversine Formula** - Calculate distance between coordinates
  - Used for airport-hotel transfers
  - Distance in kilometers
  - Duration estimation

### **External APIs**
- **Google Places API** - Hotel search and location data
  - Place ID lookup
  - Location coordinates
  - Address information

---

## Data Processing

### **Date & Time**
- **date-fns 2.30.0** - Date manipulation
  - Date formatting
  - Date calculations
  - Timezone handling

### **Utilities**
- **Custom utility functions** - Business logic helpers
  - Currency formatting
  - Date formatting
  - Slug generation
  - Order status transitions

---

## Error Handling

### **Error Response Patterns**
- **400 Bad Request** - Validation errors (Zod)
- **401 Unauthorized** - Authentication failures
- **403 Forbidden** - Authorization failures
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server errors

### **Error Handling Strategy**
- Try-catch blocks
- Zod error parsing
- Prisma error handling
- User-friendly error messages

---

## Database Connection Management

### **Connection Pooling**
- **Singleton Pattern** - Single PrismaClient instance
- Prevents connection exhaustion
- Reuses connections across requests
- Development vs production configuration

### **Connection Configuration**
```typescript
// lib/prisma.ts
- Global PrismaClient instance
- Connection pooling
- Query logging (development only)
- Error logging
```

---

## API Response Format

### **Success Responses**
```json
{
  "id": "...",
  "data": {...},
  "success": true
}
```

### **Error Responses**
```json
{
  "error": "Error message",
  "status": 400
}
```

---

## Development Tools

### **Database Tools**
- **Prisma Studio** - Database GUI (`npm run db:studio`)
- **Prisma Migrate** - Database migrations (`npm run db:migrate`)
- **Prisma Generate** - Generate Prisma Client (`npm run db:generate`)
- **Prisma Push** - Push schema to database (`npm run db:push`)

### **Scripts**
- **tsx 4.7.0** - TypeScript execution for seed scripts
- **Database Seeding** - Initial data population

---

## Server-Side Features

### **Cookie Management**
- **HTTP-only cookies** - Secure token storage
- **Secure flag** - HTTPS only in production
- **SameSite policy** - CSRF protection
- **Max age** - 7 days expiration

### **Request Processing**
- **JSON parsing** - Request body parsing
- **Cookie reading** - Authentication token extraction
- **Header validation** - Content-Type checking

---

## API Endpoints Summary

### **Public Endpoints**
- `GET /api/transfers/routes` - Get transfer routes
- `GET /api/transfers/routes-with-hotels` - Get routes with hotels
- `GET /api/google/places` - Google Places search

### **Authenticated Endpoints**
- `GET /api/auth/me` - Get current user
- `POST /api/bookings/tour` - Book a tour
- `POST /api/bookings/transfer` - Book a transfer
- `GET /api/orders/[id]` - Get order details
- `PATCH /api/orders/[id]/status` - Update order status
- `POST /api/orders/[id]/assign` - Assign driver
- `PATCH /api/drivers/[id]/availability` - Update driver availability

### **Admin Endpoints**
- `GET/POST /api/admin/tours` - Tours CRUD
- `GET/POST /api/admin/banners` - Banners CRUD
- `GET/POST /api/admin/users` - Users CRUD
- `GET/POST /api/admin/drivers` - Drivers CRUD
- `GET/POST /api/admin/hotels` - Hotels CRUD
- `GET /api/admin/charts` - Analytics data
- `PATCH /api/admin/transfers/pricing` - Update transfer pricing

---

## Performance Optimizations

### **Database**
- Indexed fields for faster queries
- Connection pooling
- Efficient queries with Prisma
- Selective field fetching

### **API**
- Serverless functions (Next.js API routes)
- Efficient error handling
- Minimal data transfer
- Optimized response sizes

---

## File Structure (Backend)

```
app/api/               # API routes
lib/                   # Backend utilities
├── auth.ts            # Authentication helpers
├── prisma.ts          # Database client
├── order-service.ts    # Order business logic
├── validations.ts     # Zod schemas
└── utils.ts           # Utility functions

prisma/                # Database
├── schema.prisma      # Database schema
└── seed.ts            # Seed script
```

---

## Summary

### **Primary Technologies:**
1. **Next.js 14** - API framework
2. **Prisma 5** - ORM
3. **PostgreSQL** - Database
4. **JWT** - Authentication
5. **bcryptjs** - Password hashing
6. **Zod** - Validation

### **Key Features:**
- RESTful API design
- Role-based authorization
- Secure authentication
- Type-safe database queries
- Comprehensive error handling
- Business logic separation

---

*Last updated: Based on package.json and project structure*


