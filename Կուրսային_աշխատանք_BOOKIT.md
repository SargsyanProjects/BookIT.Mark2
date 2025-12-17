# ԿՈՒՐՍԱՅԻՆ ԱՇԽԱՏԱՆՔ

## BOOKIT - Հայաստանում Տուրերի և Տրանսֆերների Պատվերի Ծառայություն

---

## 1. ՆԵՐԱԾՈՒԹՅՈՒՆ

### 1.1 Թեմայի Ակտուալություն

Հայաստանում զբոսաշրջության ոլորտի զարգացման հետ մեկտեղ, աճում է տուրիստական ծառայությունների պահանջարկը: Ժամանակակից տեխնոլոգիաների օգտագործումը թույլ է տալիս ստեղծել արդյունավետ և հարմարավետ համակարգեր, որոնք կապահովեն արագ և հուսալի պատվերների կառավարում: BOOKIT համակարգը նախատեսված է Հայաստանում տուրերի և օդանավակայանի տրանսֆերների պատվերների կառավարման համար:

### 1.2 Աշխատանքի Նպատակ

Ստեղծել վեբ-հավելված, որը կապահովի:
- Տուրերի և տրանսֆերների պատվերների կառավարում
- Բազմալեզու աջակցություն (Հայերեն, Անգլերեն, Ռուսերեն)
- Ադմինիստրատորի, վարորդի և օգտատիրոջ համար առանձին պորտալներ
- Իրական ժամանակում պատվերների կարգավիճակի հետևում
- Համակարգի ամբողջական կառավարում

### 1.3 Աշխատանքի Խնդիրներ

1. Մշակել օգտատերերի, վարորդների և ադմինիստրատորների համար առանձին ինտերֆեյսներ
2. Իրականացնել անվտանգ վավերացման համակարգ
3. Ստեղծել տուրերի և տրանսֆերների կառավարման համակարգ
4. Իրականացնել պատվերների կարգավիճակի հետևման համակարգ
5. Ապահովել բազմալեզու աջակցություն
6. Ստեղծել վիճակագրական վահանակ ադմինիստրատորի համար

---

## 2. ԾՐԱԳՐԱՅԻՆ ՄԻԱՑՈՒՄՆԵՐԻ ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ

### 2.1 Ծրագրային Միջոցներ

BOOKIT համակարգը մշակված է հետևյալ տեխնոլոգիաների հիման վրա:

#### 2.1.1 Frontend
- **Next.js 14+** - React-ի վրա հիմնված արդիական ֆրեյմվորկ, որը ապահովում է Server-Side Rendering (SSR) և Static Site Generation (SSG)
- **TypeScript** - JavaScript-ի տիպավորված տարբերակ, որը ապահովում է կոդի հուսալիություն և պահպանելիություն
- **TailwindCSS** - Utility-first CSS framework, որը թույլ է տալիս արագ և արդյունավետ ոճավորում
- **React Hooks** - State management և side effects-ների կառավարում

#### 2.1.2 Backend
- **Next.js API Routes** - Serverless API endpoints Next.js-ի ներսում
- **Prisma ORM** - Ժամանակակից ORM PostgreSQL-ի հետ աշխատելու համար
- **PostgreSQL** - Հզոր relational database management system
- **JWT (JSON Web Tokens)** - Անվտանգ վավերացման համակարգ
- **bcrypt** - Գաղտնաբառերի հեշավորում

#### 2.1.3 Լրացուցիչ Գրադարաններ
- **Zod** - Schema validation
- **Recharts** - Վիճակագրական գրաֆիկների ցուցադրում
- **Google Places API** - Հյուրանոցների որոնում և տեղեկատվություն
- **Lucide React** - Ժամանակակից icon library

### 2.2 Համակարգի Ճարտարապետություն

Համակարգը կառուցված է **Next.js App Router** ճարտարապետության հիման վրա:

```
BOOKIT/
├── app/                    # Next.js App Router
│   ├── admin/             # Ադմինիստրատորի պորտալ
│   │   ├── hotels/        # Հյուրանոցների կառավարում
│   │   ├── tours/         # Տուրերի կառավարում
│   │   ├── transfers/     # Տրանսֆերների կառավարում
│   │   ├── orders/        # Պատվերների կառավարում
│   │   ├── users/         # Օգտատերերի կառավարում
│   │   └── drivers/       # Վարորդների կառավարում
│   ├── api/               # API endpoints
│   │   ├── auth/          # Վավերացում
│   │   ├── bookings/      # Պատվերներ
│   │   ├── admin/         # Ադմինիստրատորի API
│   │   └── transfers/     # Տրանսֆերների API
│   ├── dashboard/         # Օգտատիրոջ վահանակ
│   ├── driver/            # Վարորդի պորտալ
│   ├── tours/             # Հանրային տուրերի էջեր
│   └── transfers/         # Տրանսֆերների էջ
├── components/            # React Components
│   ├── admin/             # Ադմինիստրատորի բաղադրիչներ
│   ├── driver/            # Վարորդի բաղադրիչներ
│   ├── layout/            # Layout բաղադրիչներ
│   └── ui/                # UI բաղադրիչներ
├── lib/                   # Utility functions
│   ├── auth.ts            # Վավերացման helpers
│   ├── order-service.ts   # Պատվերների կարգավիճակի transitions
│   ├── validations.ts     # Zod schemas
│   ├── prisma.ts          # Prisma client singleton
│   └── translations.ts    # Բազմալեզու աջակցություն
└── prisma/                # Database
    ├── schema.prisma      # Database schema
    └── seed.ts            # Seed script
```

---

## 3. ՀԱՄԱԿԱՐԳԻ ՀԱՏԿՈՒԹՅՈՒՆՆԵՐ

### 3.1 Հանրային Հատկություններ

- **Տուրերի ցուցադրում** - Օգտատերերը կարող են դիտել բոլոր հասանելի տուրերը
- **Տրանսֆերների ցուցադրում** - Օդանավակայանից դեպի հյուրանոցներ և հակառակ ուղղությամբ
- **Տուրի մանրամասներ** - Տուրի ամբողջական տեղեկատվություն, գներ, տևողություն
- **Բազմալեզու աջակցություն** - Հայերեն, Անգլերեն, Ռուսերեն
- **Responsive Design** - Աշխատում է բոլոր սարքերի վրա

### 3.2 Օգտատիրոջ Հատկություններ

- **Գրանցում և մուտք** - Անվտանգ վավերացման համակարգ
- **Անձնական վահանակ** - Պատվերների պատմություն և կարգավիճակ
- **Տուրերի պատվեր** - Տուրերի ամսաթվի և ուղևորների քանակի ընտրություն
- **Տրանսֆերների պատվեր** - Օդանավակայանից/դեպի հյուրանոցների տրանսֆերներ
- **Պատվերների հետևում** - Իրական ժամանակում պատվերի կարգավիճակի ցուցադրում
- **Պատվերի չեղարկում** - Պատվերի չեղարկում (երբ թույլատրելի է)
- **Վարորդի տեղեկատվություն** - Վարորդի կոնտակտային տվյալներ

### 3.3 Վարորդի Հատկություններ

- **Վարորդի պորտալ** - Առանձին մուտք վարորդների համար
- **Նշանակված պատվերներ** - Իրենց նշանակված պատվերների ցուցադրում
- **Պատվերի կարգավիճակի թարմացում** - ASSIGNED → IN_PROGRESS → COMPLETED
- **Հասանելիության կարգավորում** - Հասանելի/անհասանելի կարգավիճակ
- **Տրանսպորտային միջոցի տեղեկատվություն** - Մեքենայի մանրամասներ

### 3.4 Ադմինիստրատորի Հատկություններ

- **Վիճակագրական վահանակ** - Գրաֆիկներ և վիճակագրություն
- **Պատվերների կառավարում** - Բոլոր պատվերների ցուցադրում, վարորդի նշանակում
- **Տուրերի կառավարում** - Տուրերի ստեղծում, խմբագրում, ջնջում
- **Տրանսֆերների կառավարում** - Ուղիների և գների կառավարում
- **Հյուրանոցների կառավարում** - Google Places API-ի միջոցով հյուրանոցների ավելացում
- **Օգտատերերի կառավարում** - Օգտատերերի ցուցադրում և արգելափակում
- **Վարորդների կառավարում** - Վարորդների և մեքենաների տեղեկատվություն
- **Բաններների կառավարում** - Գլխավոր էջի բաններների կառավարում

---

## 4. ՏԵՂԵԿԱՅԻՆ ԲԱԶԱՅԻ ԿԱՌՈՒՑՎԱԾՔ

### 4.1 Database Schema

Համակարգը օգտագործում է PostgreSQL տվյալների բազա Prisma ORM-ի միջոցով:

#### 4.1.1 Հիմնական Մոդելներ

**User (Օգտատեր)**
- id, email, password, firstName, lastName, phone
- role: USER | ADMIN | DRIVER
- isBlocked: Boolean

**DriverProfile (Վարորդի Պրոֆիլ)**
- userId, licenseNumber, isAvailable
- vehicle: Vehicle (մեկ-մեկ)

**Vehicle (Տրանսպորտային Միջոց)**
- make, model, year, color, licensePlate, capacity

**Tour (Տուր)**
- name, description, duration, price, imageUrl
- isActive: Boolean
- locations: TourLocation[] (շատ-շատ)

**Location (Վայր)**
- name, latitude, longitude, description, imageUrl

**TransferRoute (Տրանսֆերի Ուղի)**
- fromLocation, toLocation, distance, duration
- isHotelRoute: Boolean (հյուրանոցային ուղի)
- fromHotelId, toHotelId (հյուրանոցի հղումներ)
- pricing: VehicleTypePricing[]

**Hotel (Հյուրանոց)**
- name, address, city, latitude, longitude
- googlePlaceId, phone, website, rating
- isActive: Boolean

**Order (Պատվեր)**
- userId, driverId, type: TOUR | TRANSFER
- status: PENDING | CONFIRMED | ASSIGNED | IN_PROGRESS | COMPLETED | CANCELED
- totalAmount, notes
- tourItems: OrderItemTour[]
- transferItems: OrderItemTransfer[]
- statusHistory: OrderStatusHistory[]

**Banner (Բաններ)**
- title, description, imageUrl, linkUrl
- isActive, displayOrder

### 4.2 Հարաբերություններ

- User → DriverProfile (մեկ-մեկ)
- DriverProfile → Vehicle (մեկ-մեկ)
- Tour → Location (շատ-շատ, TourLocation-ի միջոցով)
- TransferRoute → Hotel (շատ-մեկ, fromHotelId/toHotelId)
- Order → User (շատ-մեկ)
- Order → DriverProfile (շատ-մեկ)
- Order → OrderStatusHistory (մեկ-շատ)

---

## 5. ՀԱՄԱԿԱՐԳԻ ԻՐԱԿԱՆԱՑՈՒՄ

### 5.1 Վավերացում (Authentication)

Համակարգը օգտագործում է JWT (JSON Web Tokens) վավերացում httpOnly cookies-ի միջոցով:

- **Գրանցում**: bcrypt-ով գաղտնաբառի հեշավորում
- **Մուտք**: Email/password վավերացում, JWT token-ի ստեղծում
- **Պաշտպանված routes**: Middleware-ի միջոցով role-based access control

### 5.2 Պատվերների Համակարգ

#### 5.2.1 Պատվերի Կարգավիճակներ

1. **PENDING** - Պատվերը ստեղծված է, սպասում է հաստատման
2. **CONFIRMED** - Պատվերը հաստատված է
3. **ASSIGNED** - Վարորդ նշանակված է
4. **IN_PROGRESS** - Պատվերը կատարվում է
5. **COMPLETED** - Պատվերը ավարտված է
6. **CANCELED** - Պատվերը չեղարկված է

#### 5.2.2 Կարգավիճակի Transitions

Համակարգը վավերացնում է կարգավիճակի փոփոխությունները:
- Վավերական transitions-ի ստուգում
- Role-based permissions
- Վարորդը կարող է թարմացնել միայն իր նշանակված պատվերները

### 5.3 Բազմալեզու Աջակցություն

Համակարգը աջակցում է 3 լեզու:
- Հայերեն (hy)
- Անգլերեն (en)
- Ռուսերեն (ru)

Լեզվի ընտրությունը պահվում է localStorage-ում և կիրառվում ամբողջ կայքում:

### 5.4 Հյուրանոցների Ինտեգրացիա

- **Google Places API** - Հյուրանոցների որոնում
- **Դինամիկ ուղիներ** - Օդանավակայան ↔ Հյուրանոց
- **Ավտոմատ հեռավորության հաշվարկ** - Haversine formula
- **Գների կառավարում** - Ադմինիստրատորը կարող է խմբագրել գները

### 5.5 API Endpoints

#### Վավերացում
- `POST /api/auth/register` - Գրանցում
- `POST /api/auth/login` - Մուտք
- `POST /api/auth/logout` - Ելք
- `GET /api/auth/me` - Ընթացիկ օգտատեր

#### Պատվերներ
- `POST /api/bookings/tour` - Տուրի պատվեր
- `POST /api/bookings/transfer` - Տրանսֆերի պատվեր
- `PATCH /api/orders/[id]/status` - Կարգավիճակի թարմացում
- `POST /api/orders/[id]/assign` - Վարորդի նշանակում

#### Ադմինիստրատոր
- `GET /api/admin/charts` - Վիճակագրական տվյալներ
- `CRUD /api/admin/tours` - Տուրերի կառավարում
- `CRUD /api/admin/hotels` - Հյուրանոցների կառավարում
- `PATCH /api/admin/transfers/pricing` - Գների թարմացում

#### Հանրային
- `GET /api/transfers/routes-with-hotels` - Բոլոր ուղիները
- `GET /api/hotels` - Հասանելի հյուրանոցներ
- `GET /api/google/places` - Google Places որոնում

---

## 6. ԱՆՎՏԱՆԳՈՒԹՅՈՒՆ

### 6.1 Վավերացում և Ավտորիզացիա

- JWT tokens httpOnly cookies-ում
- Role-based access control (USER, DRIVER, ADMIN)
- Password hashing bcrypt-ով (12 rounds)
- Protected API routes middleware-ի միջոցով

### 6.2 Տվյալների Վավերացում

- Zod schemas բոլոր input-ների համար
- SQL injection պաշտպանություն Prisma ORM-ի միջոցով
- XSS պաշտպանություն React-ի built-in escaping

### 6.3 Database Connection Management

- Prisma Client singleton pattern
- Connection pooling
- Efficient query optimization

---

## 7. ՕԳՏԱԳՈՐԾՄԱՆ ՕՐԻՆԱԿՆԵՐ

### 7.1 Տուրի Պատվեր

1. Օգտատերը դիտում է տուրերի ցուցակը
2. Ընտրում է ցանկալի տուրը
3. Նշում է ամսաթիվ և ուղևորների քանակ
4. Հաստատում է պատվերը
5. Պատվերը ավտոմատ հաստատվում է (CONFIRMED)
6. Ադմինիստրատորը կարող է նշանակել վարորդ

### 7.2 Տրանսֆերի Պատվեր

1. Օգտատերը ընտրում է ուղի (օդանավակայան ↔ հյուրանոց)
2. Ընտրում է մեքենայի տեսակ
3. Նշում է ամսաթիվ և ժամ
4. Նշում է թռիչքի համար (ընտրովի)
5. Հաստատում է պատվերը

### 7.3 Վարորդի Աշխատանք

1. Վարորդը մուտք է գործում իր պորտալ
2. Դիտում է իր նշանակված պատվերները
3. Սկսում է պատվերը (ASSIGNED → IN_PROGRESS)
4. Ավարտում է պատվերը (IN_PROGRESS → COMPLETED)

---

## 8. ՓՈՐՁԱՐԿՈՒՄ ԵՎ ՏԵՍՏԱՎՈՐՈՒՄ

### 8.1 Ֆունկցիոնալ Փորձարկում

- ✅ Օգտատիրոջ գրանցում և մուտք
- ✅ Տուրերի պատվեր
- ✅ Տրանսֆերների պատվեր
- ✅ Պատվերների կարգավիճակի թարմացում
- ✅ Վարորդի նշանակում
- ✅ Բազմալեզու աջակցություն
- ✅ Հյուրանոցների ինտեգրացիա

### 8.2 Անվտանգության Փորձարկում

- ✅ JWT token validation
- ✅ Role-based access control
- ✅ Password hashing
- ✅ SQL injection protection
- ✅ XSS protection

### 8.3 Performance

- ✅ Database connection pooling
- ✅ Efficient queries
- ✅ Server-side rendering
- ✅ Image optimization

### 8.4 Փորձարկման Սցենարներ

#### 8.4.1 Օգտատիրոջ Գրանցում
1. Նոր օգտատեր լրացնում է գրանցման ձևը
2. Համակարգը ստուգում է email-ի եզակիությունը
3. Գաղտնաբառը հեշավորվում է bcrypt-ով
4. Օգտատերը ստանում է JWT token
5. Ավտոմատ մուտք է գործում համակարգ

#### 8.4.2 Տուրի Պատվերի Ընթացք
1. Օգտատերը դիտում է տուրերի ցուցակը
2. Ընտրում է տուրը և դիտում մանրամասները
3. Լրացնում է պատվերի ձևը (ամսաթիվ, քանակ)
4. Հաստատում է պատվերը
5. Պատվերը ավտոմատ հաստատվում է (CONFIRMED)
6. Օգտատերը տեսնում է պատվերը իր վահանակում

#### 8.4.3 Վարորդի Նշանակում
1. Ադմինիստրատորը դիտում է պատվերների ցուցակը
2. Ընտրում է պատվերը և հասանելի վարորդին
3. Նշանակում է վարորդին
4. Պատվերի կարգավիճակը փոխվում է ASSIGNED
5. Վարորդը տեսնում է պատվերը իր պորտալում

---

## 9. ԻՐԱԿԱՆԱՑՄԱՆ ԴՏԱՆՔՆԵՐ ԵՎ ԼՈՒԾՈՒՄՆԵՐ

### 9.1 Հանդիպած ԴՏանքներ

#### 9.1.1 Database Connection Pool Exhaustion
**Խնդիր**: Սկզբնական իրականացման ժամանակ յուրաքանչյուր ֆայլում ստեղծվում էր նոր PrismaClient instance, ինչը հանգեցնում էր database connection pool-ի սպառմանը:

**Լուծում**: Ստեղծվել է Prisma Client singleton pattern (`lib/prisma.ts`), որը ապահովում է մեկ instance-ի օգտագործում ամբողջ հավելվածում:

#### 9.1.2 Բազմալեզու Աջակցություն
**Խնդիր**: Google Translate widget-ը աշխատում էր միայն navbar-ում և չէր թարգմանում ամբողջ կայքը:

**Լուծում**: Ստեղծվել է custom language context system (`lib/language-context.tsx`) և translations dictionary (`lib/translations.ts`), որը ապահովում է ամբողջ կայքի թարգմանությունը:

#### 9.1.3 Հյուրանոցների Դինամիկ Ուղիներ
**Խնդիր**: Պահանջվում էր ստեղծել դինամիկ ուղիներ օդանավակայանից դեպի ցանկացած հյուրանոց:

**Լուծում**: 
- Ավելացվել է Hotel model database-ում
- Google Places API ինտեգրացիա հյուրանոցների որոնման համար
- Դինամիկ route generation `routes-with-hotels` API-ում
- Haversine formula-ի օգտագործում հեռավորության հաշվարկի համար

### 9.2 Կոդի Օպտիմիզացիա

#### 9.2.1 Server Components vs Client Components
Համակարգը օպտիմալորեն օգտագործում է Next.js 14-ի Server Components-ը:
- Server Components - տվյալների fetch-ի համար (pages, API routes)
- Client Components - ինտերակտիվություն (forms, buttons, state management)

#### 9.2.2 Image Optimization
- Next.js Image component-ի օգտագործում
- Automatic image optimization
- Lazy loading

---

## 10. ՏԵԽՆԻԿԱԿԱՆ ՄԱՆՐԱՄԱՍՆԵՐ

### 10.1 Կոդի Օրինակներ

#### 10.1.1 Վավերացում (Authentication)

```typescript
// lib/auth.ts
export async function requireAuth(
  request: NextRequest,
  allowedRoles?: UserRole[]
): Promise<JWTPayload | null> {
  const user = await getCurrentUser(request)
  if (!user) return null
  if (allowedRoles && !allowedRoles.includes(user.role)) return null
  return user
}
```

#### 10.1.2 Պատվերի Կարգավիճակի Transition

```typescript
// lib/order-service.ts
export async function transitionOrderStatus({
  orderId,
  newStatus,
  actorId,
  actorRole,
  notes,
}: OrderTransition) {
  // Վավերացում transitions-ի
  const allowedStatuses = validTransitions[order.status]
  if (!allowedStatuses.includes(newStatus)) {
    throw new Error(`Invalid status transition`)
  }
  
  // Role-based permissions
  const allowedStatusesForRole = rolePermissions[actorRole]
  if (!allowedStatusesForRole.includes(newStatus)) {
    throw new Error(`Role ${actorRole} cannot transition to ${newStatus}`)
  }
  
  // Update order status
  // Create status history
}
```

#### 10.1.3 Բազմալեզու Աջակցություն

```typescript
// lib/language-context.tsx
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  
  const t = (key: string): string => {
    return translations[language]?.[key] || translations["en"]?.[key] || key
  }
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
```

### 10.2 Database Queries

#### 10.2.1 Տուրերի Ստացում

```typescript
const tours = await prisma.tour.findMany({
  where: { isActive: true },
  include: {
    locations: {
      include: { location: true },
      orderBy: { order: "asc" },
    },
  },
  orderBy: { createdAt: "desc" },
})
```

#### 10.2.2 Պատվերների Ստացում Վարորդի Համար

```typescript
const orders = await prisma.order.findMany({
  where: {
    driverId,
    status: {
      in: ["ASSIGNED", "IN_PROGRESS"],
    },
  },
  include: {
    user: { select: { firstName: true, lastName: true, email: true } },
    tourItems: { include: { tour: true } },
    transferItems: { include: { route: true } },
  },
})
```

---

## 11. ՕԳՏԱԳՈՐԾՄԱՆ ՕՐԻՆԱԿՆԵՐ (ԸՆԴԱՐՁ)

### 11.1 Ադմինիստրատորի Աշխատանք

#### 11.1.1 Նոր Տուրի Ավելացում
1. Ադմինիստրատորը մուտք է գործում `/admin/tours`
2. Սեղմում է "Create New Tour"
3. Լրացնում է տուրի տեղեկատվությունը (անուն, նկարագրություն, գին, տևողություն)
4. Ընտրում է վայրերը (locations)
5. Վերբեռնում է նկար (URL կամ base64)
6. Հաստատում է ստեղծումը
7. Տուրը հայտնվում է հանրային էջում

#### 11.1.2 Հյուրանոցի Ավելացում
1. Ադմինիստրատորը մուտք է գործում `/admin/hotels`
2. Սեղմում է "Add Hotel"
3. Օգտագործում է Google Places search-ը հյուրանոց գտնելու համար
4. Ընտրում է հյուրանոցը ցուցակից
5. Համակարգը ավտոմատ լրացնում է տվյալները
6. Հաստատում է ավելացումը
7. Հյուրանոցը հայտնվում է տրանսֆերի պատվերի էջում

#### 11.1.3 Գների Խմբագրում
1. Ադմինիստրատորը մուտք է գործում `/admin/transfers`
2. Ընտրում է ուղին
3. Սեղմում է "Edit Pricing"
4. Խմբագրում է գները տարբեր մեքենաների համար
5. Հաստատում է փոփոխությունները
6. Նոր գները կիրառվում են անմիջապես

### 11.2 Օգտատիրոջ Աշխատանք

#### 11.2.1 Տուրի Պատվեր
1. Օգտատերը դիտում է տուրերի ցուցակը
2. Ընտրում է "Yerevan City Tour"
3. Դիտում է մանրամասները (վայրեր, գին, տևողություն)
4. Սեղմում է "Book Now"
5. Լրացնում է ամսաթիվ և ուղևորների քանակ
6. Հաստատում է պատվերը
7. Տեսնում է հաստատման հաղորդագրություն
8. Պատվերը հայտնվում է dashboard-ում

#### 11.2.2 Տրանսֆերի Պատվեր
1. Օգտատերը մուտք է գործում `/transfers`
2. Ընտրում է ուղի (օրինակ: "Zvartnots Airport → Hotel Armenia")
3. Ընտրում է մեքենայի տեսակ (Sedan, SUV, Van)
4. Նշում է ամսաթիվ և ժամ
5. Նշում է թռիչքի համար (ընտրովի)
6. Տեսնում է ընդհանուր գինը
7. Հաստատում է պատվերը
8. Ստանում է հաստատում

### 11.3 Վարորդի Աշխատանք

#### 11.3.1 Պատվերի Կատարում
1. Վարորդը մուտք է գործում `/driver`
2. Տեսնում է իր նշանակված պատվերները
3. Ընտրում է պատվերը
4. Դիտում է հաճախորդի տեղեկատվությունը
5. Սեղմում է "Start Order" (ASSIGNED → IN_PROGRESS)
6. Կատարում է պատվերը
7. Սեղմում է "Complete Order" (IN_PROGRESS → COMPLETED)
8. Պատվերը ավարտված է

---

## 12. ՀԱՄԱԿԱՐԳԻ ԴԵՊԼՈՅՄԵՆՏ

### 12.1 Production Build

```bash
# Build production version
npm run build

# Start production server
npm start
```

### 12.2 Environment Variables

Production-ում անհրաժեշտ է կարգավորել:

```env
DATABASE_URL="postgresql://user:password@host:5432/bookit?schema=public"
JWT_SECRET="strong-secret-key-min-32-characters"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NEXT_PUBLIC_GOOGLE_PLACES_API_KEY="your-google-places-api-key"
```

### 12.3 Database Migrations

```bash
# Create migration
npm run db:migrate

# Apply migrations
npm run db:push
```

### 12.4 Deployment Options

- **Vercel** - Next.js-ի համար օպտիմալ
- **AWS** - EC2, RDS
- **DigitalOcean** - App Platform
- **Heroku** - PaaS solution

---

## 13. ՎԻՃԱԿԱԳՐՈՒԹՅՈՒՆ ԵՎ ՎԻՃԱԽԳՐԱԿԱՆ ՎԱՀԱՆԱԿ

### 13.1 Վիճակագրական Տվյալներ

Ադմինիստրատորի վահանակում ցուցադրվում են:

- **Ընդհանուր պատվերներ** - Բոլոր պատվերների քանակ
- **Ընդհանուր եկամուտ** - Բոլոր պատվերների գումար
- **Ակտիվ պատվերներ** - PENDING, CONFIRMED, ASSIGNED, IN_PROGRESS
- **Օգտատերերի քանակ** - Գրանցված օգտատերեր
- **Վարորդների քանակ** - Գրանցված վարորդներ
- **Հասանելի տուրեր** - Ակտիվ տուրերի քանակ

### 13.2 Գրաֆիկներ

Recharts library-ի օգտագործումով ցուցադրվում են:

- **Պատվերների դինամիկա** - Վերջին 30 օրվա պատվերների քանակ
- **Եկամուտների դինամիկա** - Վերջին 30 օրվա եկամուտներ
- **Օրական վիճակագրություն** - Պատվերներ և եկամուտներ օրական

---

## 14. ԱՊԱԳԱ ԶԱՐԳԱՑՈՒՄՆԵՐ

### 14.1 Կարճաժամկետ (3-6 ամիս)

- **Email Notifications** - Պատվերների մասին email-ներ
- **SMS Notifications** - SMS ծանուցումներ
- **Payment Integration** - Վճարման համակարգի ինտեգրացիա
- **Reviews System** - Գնահատականների համակարգ

### 14.2 Միջնաժամկետ (6-12 ամիս)

- **Mobile Application** - iOS և Android հավելվածներ
- **Real-time Tracking** - GPS-ով վարորդի հետևում
- **Chat System** - Հաճախորդ-վարորդ հաղորդակցություն
- **Loyalty Program** - Հավատարմության ծրագիր

### 14.3 Երկարաժամկետ (12+ ամիս)

- **AI Recommendations** - AI-ով տուրերի առաջարկություններ
- **Multi-currency Support** - Բազմարժույթ աջակցություն
- **Advanced Analytics** - Ընդլայնված վիճակագրություն
- **API for Partners** - Partner API-ներ

---

## 15. ԵԶՐԱԿԱՑՈՒԹՅՈՒՆ

---

## 15. ԵԶՐԱԿԱՑՈՒԹՅՈՒՆ

BOOKIT համակարգը հաջողությամբ իրականացնում է Հայաստանում տուրերի և տրանսֆերների պատվերների կառավարման բոլոր պահանջները:

### 15.1 Հասած Արդյունքներ

- ✅ Ամբողջական վեբ-հավելված Next.js 14-ով
- ✅ Բազմալեզու աջակցություն (Հայերեն, Անգլերեն, Ռուսերեն)
- ✅ Երեք տեսակի օգտատերերի համար առանձին պորտալներ
- ✅ Հյուրանոցների ինտեգրացիա Google Places API-ի միջոցով
- ✅ Իրական ժամանակում պատվերների կարգավիճակի հետևում
- ✅ Վիճակագրական վահանակ ադմինիստրատորի համար
- ✅ Անվտանգ վավերացման համակարգ
- ✅ Database connection optimization
- ✅ Responsive design բոլոր սարքերի համար

### 15.2 Սովորած Դասեր

Այս նախագծի մշակման ընթացքում սովորեցինք:

1. **Next.js 14 App Router** - Ժամանակակից React framework-ի օգտագործում
2. **TypeScript** - Type-safe development
3. **Prisma ORM** - Database management
4. **JWT Authentication** - Անվտանգ վավերացում
5. **Multi-language Support** - Բազմալեզու համակարգերի մշակում
6. **API Integration** - Google Places API-ի օգտագործում
7. **State Management** - React Context API
8. **Database Optimization** - Connection pooling և query optimization

### 15.3 Նպատակների Հասնելը

Նախագծի սկզբնական նպատակները ամբողջությամբ իրականացվել են:

- ✅ Ստեղծվել է ամբողջական վեբ-հավելված
- ✅ Իրականացվել է բազմալեզու աջակցություն
- ✅ Ստեղծվել են առանձին պորտալներ բոլոր օգտատերերի համար
- ✅ Իրականացվել է պատվերների կարգավիճակի հետևում
- ✅ Ստեղծվել է վիճակագրական վահանակ
- ✅ Իրականացվել է անվտանգ վավերացում

---

## 16. ԳՐԱԿԱՆՈՒԹՅՈՒՆ

1. Next.js Documentation - https://nextjs.org/docs
2. Prisma Documentation - https://www.prisma.io/docs
3. PostgreSQL Documentation - https://www.postgresql.org/docs/
4. TypeScript Documentation - https://www.typescriptlang.org/docs/
5. React Documentation - https://react.dev/
6. TailwindCSS Documentation - https://tailwindcss.com/docs
7. Google Places API - https://developers.google.com/maps/documentation/places/web-service

---

## ՀԱՎԵԼՎԱԾՆԵՐ

### Հավելված Ա: Database Schema Diagram
(Տվյալների բազայի սխեմայի դիագրամ)

### Հավելված Բ: API Documentation
(API endpoints-ների ամբողջական ցուցակ)

### Հավելված Գ: Screenshots
(Համակարգի էկրանային լուսանկարներ)

---

**Աշխատանքը կատարված է:** [Ձեր անունը]  
**Տարի:** 2024  
**Հաստատություն:** [Ձեր հաստատությունը]

