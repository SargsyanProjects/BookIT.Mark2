# Security Technology Stack - BOOKIT Project

## Authentication

### **Authentication Method**
- **JWT (JSON Web Tokens)** - Token-based authentication
  - Library: `jsonwebtoken 9.0.2`
  - Token expiration: 7 days
  - Secure token signing with secret key

### **Token Storage**
- **HTTP-only Cookies** - Secure token storage
  - Prevents XSS attacks
  - Not accessible via JavaScript
  - Automatic inclusion in requests

### **Cookie Security Settings**
```typescript
{
  httpOnly: true,           // Not accessible via JavaScript
  secure: production,       // HTTPS only in production
  sameSite: "lax",          // CSRF protection
  maxAge: 7 days,           // Token expiration
  path: "/"                 // Available site-wide
}
```

---

## Password Security

### **Password Hashing**
- **bcryptjs 2.4.3** - Password hashing library
  - Salt rounds: 12
  - One-way hashing (cannot be reversed)
  - Slow hashing algorithm (prevents brute force)

### **Password Storage**
- Passwords are **never stored in plain text**
- Only hashed passwords stored in database
- Original passwords cannot be retrieved

### **Password Verification**
- Compare input password with stored hash
- Uses bcrypt's `compare()` function
- Constant-time comparison (prevents timing attacks)

---

## Authorization

### **Role-Based Access Control (RBAC)**
- **Three Roles:**
  - `USER` - Regular customers
  - `ADMIN` - System administrators
  - `DRIVER` - Delivery drivers

### **Authorization Levels**

#### **Public Routes** (No authentication required)
- Homepage
- Tours listing
- Transfers page
- About/Contact pages
- Login/Register pages

#### **Authenticated Routes** (Any logged-in user)
- User dashboard
- Order booking
- Order viewing
- Profile management

#### **Role-Specific Routes**
- **ADMIN only:**
  - `/admin/*` - All admin panel routes
  - User management
  - Driver management
  - Order management
  - Analytics dashboard

- **DRIVER only:**
  - `/driver/*` - Driver dashboard
  - Order assignment
  - Availability management

- **USER only:**
  - `/dashboard` - Customer dashboard
  - Booking tours/transfers

### **Authorization Implementation**
```typescript
// Middleware function
requireAuth(request, allowedRoles?: UserRole[])
- Verifies JWT token
- Checks user role
- Returns null if unauthorized
```

---

## Input Validation & Sanitization

### **Validation Library**
- **Zod 3.22.4** - Schema validation
  - Type-safe validation
  - Runtime type checking
  - Automatic error messages

### **Validation Coverage**
- **User Input:**
  - Email format validation
  - Password strength (min 6 characters)
  - Name validation
  - Phone number validation

- **API Requests:**
  - Request body validation
  - Query parameter validation
  - Path parameter validation

- **Form Data:**
  - Tour booking data
  - Transfer booking data
  - Admin CRUD operations

### **Validation Examples**
```typescript
// Email validation
z.string().email()

// Password validation
z.string().min(6)

// Enum validation
z.enum(["USER", "ADMIN", "DRIVER"])

// Number validation
z.number().positive()
```

---

## SQL Injection Prevention

### **Protection Method**
- **Prisma ORM** - Parameterized queries
  - All queries are parameterized
  - No raw SQL string concatenation
  - Automatic escaping of user input

### **Safe Query Examples**
```typescript
// Safe - Prisma handles escaping
prisma.user.findUnique({
  where: { email: userInput }
})

// Safe - Type-safe queries
prisma.order.create({
  data: validatedData
})
```

---

## XSS (Cross-Site Scripting) Prevention

### **Protection Methods**
1. **React's Built-in Escaping**
   - All user input is automatically escaped
   - JSX prevents script injection

2. **Content Security**
   - HTTP-only cookies (prevents token theft)
   - No inline scripts in user content

3. **Input Sanitization**
   - Zod validation removes invalid characters
   - Type checking prevents malicious input

---

## CSRF (Cross-Site Request Forgery) Protection

### **Protection Methods**
1. **SameSite Cookie Attribute**
   - `sameSite: "lax"` - Prevents CSRF attacks
   - Cookies only sent with same-site requests

2. **Token-Based Authentication**
   - JWT tokens in HTTP-only cookies
   - Tokens cannot be accessed by malicious scripts

---

## Account Security

### **Account Blocking**
- `isBlocked` field in User model
- Blocked users cannot login
- Admin can block/unblock users

### **Account Protection**
- Login attempts validation
- Invalid credentials return generic error
- No user enumeration (same error for invalid email/password)

---

## API Security

### **Request Validation**
- All API endpoints validate input
- Zod schemas for all requests
- Type-safe request handling

### **Error Handling**
- Generic error messages (no sensitive info)
- No stack traces in production
- Proper HTTP status codes

### **Rate Limiting**
- *Note: Could be enhanced with rate limiting middleware*

---

## Data Security

### **Sensitive Data Protection**
- **Passwords:**
  - Hashed with bcrypt
  - Never returned in API responses
  - Not logged anywhere

- **JWT Tokens:**
  - Stored in HTTP-only cookies
  - Not exposed in client-side code
  - Expire after 7 days

- **User Data:**
  - Email addresses are unique
  - Phone numbers optional
  - Personal data only accessible to authorized users

### **Data Access Control**
- Users can only access their own orders
- Admins can access all data
- Drivers can only access assigned orders

---

## Environment Variables

### **Security Configuration**
- **JWT_SECRET** - Secret key for token signing
  - Should be strong, random string
  - Different for production/development
  - Never committed to version control

### **Database Security**
- **DATABASE_URL** - Database connection string
  - Contains credentials
  - Should use connection pooling
  - Encrypted in transit (SSL)

---

## Secure Headers

### **Cookie Headers**
- `HttpOnly` - Prevents JavaScript access
- `Secure` - HTTPS only (production)
- `SameSite` - CSRF protection

### **Response Headers**
- Standard Next.js security headers
- Content-Type validation

---

## Authentication Flow Security

### **Registration Flow**
1. Validate input (Zod)
2. Check email uniqueness
3. Hash password (bcrypt)
4. Create user
5. Generate JWT token
6. Set secure cookie
7. Return user data (no password)

### **Login Flow**
1. Validate input (Zod)
2. Find user by email
3. Check if account is blocked
4. Verify password (bcrypt)
5. Generate JWT token
6. Set secure cookie
7. Return user data

### **Authorization Flow**
1. Extract token from cookie
2. Verify token signature
3. Check token expiration
4. Validate user role
5. Grant/deny access

---

## Order Status Security

### **Status Transition Rules**
- Role-based status transitions
- Only authorized roles can change status
- Status history tracking (audit trail)
- Prevents invalid state changes

### **Business Logic Security**
- Order assignment validation
- Driver availability checks
- Order ownership verification

---

## File Upload Security

### **Image Handling**
- URL-based image storage
- Base64 encoding for previews
- External image domains whitelisted
- No file upload to server (uses URLs)

---

## Security Best Practices Implemented

### **✅ Implemented**
- Password hashing (bcrypt)
- JWT authentication
- HTTP-only cookies
- Input validation (Zod)
- SQL injection prevention (Prisma)
- XSS prevention (React)
- CSRF protection (SameSite)
- Role-based authorization
- Account blocking
- Secure error handling
- Type-safe queries

### **⚠️ Could Be Enhanced**
- Rate limiting
- Password strength requirements
- Two-factor authentication (2FA)
- Session management
- IP-based blocking
- Security headers middleware
- Request logging
- Security monitoring

---

## Security Checklist

### **Authentication**
- ✅ Secure password storage
- ✅ Token-based authentication
- ✅ Secure cookie storage
- ✅ Token expiration
- ⚠️ Password strength requirements (basic)

### **Authorization**
- ✅ Role-based access control
- ✅ Route-level protection
- ✅ Resource-level permissions
- ✅ Account blocking

### **Input Validation**
- ✅ Schema validation
- ✅ Type checking
- ✅ Sanitization
- ✅ Error handling

### **Data Protection**
- ✅ SQL injection prevention
- ✅ XSS prevention
- ✅ CSRF protection
- ✅ Secure data storage

### **Infrastructure**
- ✅ Environment variables
- ✅ Secure connections
- ✅ Error handling
- ⚠️ Rate limiting (not implemented)

---

## Security Recommendations

### **Immediate Improvements**
1. **Rate Limiting** - Prevent brute force attacks
2. **Password Policy** - Enforce stronger passwords
3. **Security Headers** - Add security headers middleware
4. **Logging** - Security event logging

### **Future Enhancements**
1. **2FA** - Two-factor authentication
2. **OAuth** - Social login options
3. **Session Management** - Active session tracking
4. **Security Monitoring** - Anomaly detection

---

## Summary

### **Security Technologies:**
1. **JWT** - Authentication tokens
2. **bcryptjs** - Password hashing
3. **Zod** - Input validation
4. **Prisma** - SQL injection prevention
5. **HTTP-only Cookies** - Token storage
6. **RBAC** - Authorization system

### **Security Features:**
- Secure authentication
- Password protection
- Input validation
- SQL injection prevention
- XSS prevention
- CSRF protection
- Role-based access control
- Account security

---

*Last updated: Based on security implementation in the codebase*


