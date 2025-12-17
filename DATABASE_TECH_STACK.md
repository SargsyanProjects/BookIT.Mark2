# Database Technology Stack - BOOKIT Project

## Database System

### **Primary Database**
- **PostgreSQL** - Open-source relational database
  - ACID compliance
  - Relational data model
  - SQL support
  - Advanced features (JSON, arrays, etc.)

---

## ORM & Database Tools

### **ORM Framework**
- **Prisma 5.7.1** - Next-generation ORM
  - Type-safe database client
  - Schema-first approach
  - Migration system
  - Database introspection
  - Query builder

### **Prisma Client**
- **@prisma/client 5.7.1** - Generated database client
  - Type-safe queries
  - Auto-completion
  - Runtime type checking

### **Database Driver**
- **pg 8.16.3** - PostgreSQL client for Node.js (dev dependency)

---

## Database Schema

### **Schema File**
- **prisma/schema.prisma** - Single source of truth for database structure

### **Schema Components**

#### **Enums**
```prisma
enum UserRole {
  USER
  ADMIN
  DRIVER
}

enum OrderType {
  TOUR
  TRANSFER
}

enum OrderStatus {
  PENDING
  CONFIRMED
  ASSIGNED
  IN_PROGRESS
  COMPLETED
  CANCELED
}
```

---

## Database Models

### **1. User Model**
```prisma
model User {
  id            String       @id @default(cuid())
  email         String       @unique
  password      String
  firstName     String
  lastName      String
  phone         String?
  role          UserRole     @default(USER)
  isBlocked     Boolean      @default(false)
  createdAt     DateTime     @default(now())
  updatedAt     DateTime     @updatedAt
  
  orders        Order[]
  driverProfile DriverProfile?
}
```

**Fields:**
- Primary key: `id` (CUID)
- Unique: `email`
- Relations: Orders, DriverProfile (optional)

### **2. DriverProfile Model**
```prisma
model DriverProfile {
  id            String   @id @default(cuid())
  userId        String   @unique
  licenseNumber String
  isAvailable   Boolean  @default(true)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  user          User     @relation(...)
  vehicle       Vehicle?
  orders        Order[]
}
```

**Fields:**
- One-to-one with User
- One-to-one with Vehicle (optional)
- One-to-many with Orders

### **3. Vehicle Model**
```prisma
model Vehicle {
  id            String   @id @default(cuid())
  driverId      String   @unique
  make          String
  model         String
  year          Int
  color         String
  licensePlate  String   @unique
  capacity      Int
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  driver        DriverProfile @relation(...)
}
```

**Fields:**
- Unique: `licensePlate`
- One-to-one with DriverProfile

### **4. Location Model**
```prisma
model Location {
  id          String   @id @default(cuid())
  name        String
  nameEn      String?
  nameRu      String?
  description String?  @db.Text
  descriptionEn String? @db.Text
  descriptionRu String? @db.Text
  latitude    Float
  longitude   Float
  imageUrl    String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  tourLocations TourLocation[]
}
```

**Fields:**
- Multi-language support (name, description)
- Geographic coordinates (latitude, longitude)
- Many-to-many with Tours

### **5. Tour Model**
```prisma
model Tour {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  nameEn      String?
  nameRu      String?
  description String   @db.Text
  descriptionEn String? @db.Text
  descriptionRu String? @db.Text
  duration    Int
  price       Float
  imageUrl    String?
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  locations   TourLocation[]
  tourItems   OrderItemTour[]
}
```

**Fields:**
- Unique: `slug` (URL-friendly identifier)
- Multi-language support
- Many-to-many with Locations
- One-to-many with OrderItems

### **6. Hotel Model**
```prisma
model Hotel {
  id          String   @id @default(cuid())
  name        String
  nameEn      String?
  nameRu      String?
  placeId     String?  @unique
  latitude    Float
  longitude   Float
  address     String?
  addressEn   String?
  addressRu   String?
  imageUrl    String?
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  fromHotelTransfers TransferRoute[] @relation("FromHotel")
  toHotelTransfers   TransferRoute[] @relation("ToHotel")
}
```

**Fields:**
- Unique: `placeId` (Google Places ID)
- Geographic coordinates
- Multi-language support
- Many-to-many with TransferRoutes

### **7. TransferRoute Model**
```prisma
model TransferRoute {
  id            String   @id @default(cuid())
  name          String
  nameEn        String?
  nameRu        String?
  fromLocation  String
  fromLocationEn String?
  fromLocationRu String?
  toLocation    String
  toLocationEn  String?
  toLocationRu  String?
  distance      Float
  duration      Int
  isActive      Boolean  @default(true)
  isHotelRoute  Boolean  @default(false)
  fromHotelId   String?
  toHotelId     String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  fromHotel     Hotel? @relation("FromHotel", ...)
  toHotel       Hotel? @relation("ToHotel", ...)
  pricing       VehicleTypePricing[]
  orderItems    OrderItemTransfer[]
}
```

**Fields:**
- Distance (km) and duration (minutes)
- Hotel route support
- Optional relations to Hotels
- One-to-many with Pricing and OrderItems

### **8. VehicleTypePricing Model**
```prisma
model VehicleTypePricing {
  id        String   @id @default(cuid())
  routeId   String
  vehicleType String
  price     Float
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  route     TransferRoute @relation(...)
}
```

**Fields:**
- Pricing per vehicle type per route
- Many-to-one with TransferRoute

### **9. Order Model**
```prisma
model Order {
  id            String      @id @default(cuid())
  userId        String
  driverId      String?
  type          OrderType
  status        OrderStatus @default(PENDING)
  totalAmount   Float
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
  
  user          User        @relation(...)
  driver        DriverProfile? @relation(...)
  tourItems     OrderItemTour[]
  transferItems OrderItemTransfer[]
  statusHistory OrderStatusHistory[]
}
```

**Fields:**
- Order type: TOUR or TRANSFER
- Status tracking
- Optional driver assignment
- One-to-many with Items and StatusHistory

### **10. OrderItemTour Model**
```prisma
model OrderItemTour {
  id        String   @id @default(cuid())
  orderId   String
  tourId    String
  quantity  Int
  price     Float
  startDate DateTime
  endDate   DateTime
  createdAt DateTime @default(now())
  
  order     Order    @relation(...)
  tour      Tour     @relation(...)
}
```

### **11. OrderItemTransfer Model**
```prisma
model OrderItemTransfer {
  id            String    @id @default(cuid())
  orderId       String
  routeId       String
  vehicleType   String
  price         Float
  transferDate  DateTime
  pickupTime    DateTime
  flightNumber  String?
  passengerName String?
  createdAt     DateTime  @default(now())
  
  order         Order     @relation(...)
  route         TransferRoute @relation(...)
}
```

### **12. OrderStatusHistory Model**
```prisma
model OrderStatusHistory {
  id        String      @id @default(cuid())
  orderId   String
  status    OrderStatus
  changedBy String
  notes     String?
  createdAt DateTime    @default(now())
  
  order     Order       @relation(...)
}
```

**Purpose:** Track all status changes for audit trail

### **13. Banner Model**
```prisma
model Banner {
  id           String   @id @default(cuid())
  title        String
  description  String?  @db.Text
  imageUrl     String
  linkUrl      String?
  displayOrder Int      @default(0)
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}
```

**Purpose:** Homepage banner management

### **14. TourLocation Model (Join Table)**
```prisma
model TourLocation {
  id         String   @id @default(cuid())
  tourId     String
  locationId String
  order      Int
  createdAt  DateTime @default(now())
  
  tour       Tour     @relation(...)
  location   Location @relation(...)
}
```

**Purpose:** Many-to-many relationship between Tours and Locations

---

## Database Relationships

### **One-to-One**
- User ↔ DriverProfile
- DriverProfile ↔ Vehicle

### **One-to-Many**
- User → Orders
- DriverProfile → Orders
- Tour → OrderItemTour
- TransferRoute → OrderItemTransfer
- Order → OrderStatusHistory
- TransferRoute → VehicleTypePricing

### **Many-to-Many**
- Tour ↔ Location (via TourLocation)
- Hotel ↔ TransferRoute (via fromHotelId/toHotelId)

---

## Database Indexes

### **Primary Keys**
- All models use `id` as primary key (CUID)

### **Unique Constraints**
- User.email
- Vehicle.licensePlate
- Tour.slug
- Hotel.placeId

### **Indexed Fields**
- TransferRoute.fromHotelId
- TransferRoute.toHotelId
- Order.userId
- Order.driverId

---

## Database Features Used

### **Data Types**
- **String** - Text data
- **Int** - Integer numbers
- **Float** - Decimal numbers
- **Boolean** - True/false values
- **DateTime** - Timestamps
- **@db.Text** - Large text fields

### **Default Values**
- `@default(now())` - Current timestamp
- `@default(updatedAt)` - Auto-update timestamp
- `@default(true/false)` - Boolean defaults
- `@default(0)` - Numeric defaults
- `@default(USER)` - Enum defaults

### **Constraints**
- `@unique` - Unique constraint
- `@id` - Primary key
- `@default()` - Default values
- `@updatedAt` - Auto-update field

### **Relations**
- `@relation()` - Define relationships
- `onDelete: Cascade` - Cascade delete
- `fields` and `references` - Foreign keys

---

## Database Migrations

### **Migration System**
- **Prisma Migrate** - Version control for database schema
- **Migration Files** - Track schema changes
- **Rollback Support** - Revert migrations if needed

### **Migration Commands**
```bash
npm run db:migrate    # Create and apply migration
npm run db:push       # Push schema without migration
npm run db:generate   # Generate Prisma Client
```

---

## Database Seeding

### **Seed Script**
- **prisma/seed.ts** - Initial data population
- **Seed Data:**
  - Admin user
  - Driver users with profiles
  - Locations
  - Tours
  - Transfer routes
  - Banners

### **Seed Command**
```bash
npm run db:seed
```

---

## Connection Management

### **Connection Pooling**
- **Singleton Pattern** - Single PrismaClient instance
- Prevents connection exhaustion
- Reuses connections efficiently

### **Connection Configuration**
```typescript
// lib/prisma.ts
- Global PrismaClient instance
- Development: Query logging enabled
- Production: Error logging only
- Connection pooling handled by Prisma
```

---

## Database Queries

### **Query Types Used**
- **findUnique** - Find by unique field
- **findMany** - Find multiple records
- **findFirst** - Find first matching record
- **create** - Create new record
- **update** - Update existing record
- **delete** - Delete record
- **upsert** - Update or create
- **aggregate** - Aggregate functions (count, sum, etc.)
- **include** - Include related data
- **select** - Select specific fields
- **where** - Filter conditions
- **orderBy** - Sort results

### **Example Queries**
```typescript
// Find user with orders
prisma.user.findUnique({
  where: { email },
  include: { orders: true }
})

// Aggregate revenue
prisma.order.aggregate({
  where: { status: { not: "CANCELED" } },
  _sum: { totalAmount: true }
})

// Complex query with relations
prisma.order.findMany({
  include: {
    user: true,
    driver: { include: { user: true } },
    tourItems: { include: { tour: true } }
  }
})
```

---

## Database Tools

### **Prisma Studio**
- Visual database browser
- Edit data directly
- View relationships
- Command: `npm run db:studio`

### **Database Management**
- Schema validation
- Migration tracking
- Type generation
- Query optimization

---

## Summary

### **Database System:**
- **PostgreSQL** - Relational database

### **ORM:**
- **Prisma 5.7.1** - Type-safe ORM

### **Total Models:**
- **14 Models** - Complete data structure

### **Key Features:**
- Type-safe queries
- Relationship management
- Migration system
- Multi-language support
- Audit trails (status history)
- Geographic data support

---

*Last updated: Based on prisma/schema.prisma*


