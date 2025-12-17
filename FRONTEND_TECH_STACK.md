# Frontend Technology Stack - BOOKIT Project

## Core Framework & Language

### **Framework**
- **Next.js 14.1.0** - React-based full-stack framework
  - App Router architecture
  - Server-Side Rendering (SSR)
  - Static Site Generation (SSG)
  - API Routes
  - Image optimization

### **Programming Languages**
- **TypeScript 5** - Primary language for type safety
- **JavaScript (ES5/ESNext)** - Runtime language
- **JSX/TSX** - React component syntax

### **UI Library**
- **React 18.2.0** - UI library
- **React DOM 18.2.0** - React rendering for web

---

## Styling & CSS

### **CSS Framework**
- **Tailwind CSS 3.3.0** - Utility-first CSS framework
  - Custom theme configuration
  - Dark mode support
  - Responsive design utilities

### **CSS Tools**
- **PostCSS 8** - CSS processing tool
- **Autoprefixer 10.0.1** - Automatic vendor prefixing
- **tailwindcss-animate 1.0.7** - Animation utilities for Tailwind

### **CSS Utilities**
- **tailwind-merge 2.2.0** - Merge Tailwind classes intelligently
- **clsx 2.0.0** - Conditional class names utility

---

## UI Components & Libraries

### **Radix UI** (Headless UI Components)
- **@radix-ui/react-dialog 1.0.5** - Dialog/Modal components
- **@radix-ui/react-dropdown-menu 2.0.6** - Dropdown menu components
- **@radix-ui/react-select 2.0.0** - Select dropdown components
- **@radix-ui/react-slot 1.0.2** - Slot component for composition
- **@radix-ui/react-tabs 1.0.4** - Tab components

### **Icons**
- **lucide-react 0.303.0** - Modern icon library

### **Charts & Data Visualization**
- **recharts 2.10.3** - React charting library for analytics

---

## Form Handling & Validation

### **Validation**
- **zod 3.22.4** - TypeScript-first schema validation
  - Form validation
  - API request validation
  - Type-safe schemas

---

## Date & Time

### **Date Utilities**
- **date-fns 2.30.0** - Modern date utility library
  - Date formatting
  - Date manipulation
  - Localization support

---

## State Management & Hooks

### **React Hooks**
- `useState` - Component state management
- `useEffect` - Side effects handling
- `useRouter` - Next.js navigation
- `usePathname` - Current route path
- `useSearchParams` - URL query parameters
- Custom hooks for language context

---

## Routing & Navigation

### **Next.js App Router**
- File-based routing
- Dynamic routes (`[id]`, `[slug]`)
- Route groups
- Layouts and nested layouts
- Route handlers (API routes)

---

## Build Tools & Development

### **Build System**
- **Next.js Build** - Built-in bundler and compiler
- **TypeScript Compiler** - Type checking and compilation

### **Development Tools**
- **ESLint 8** - Code linting
- **eslint-config-next 14.1.0** - Next.js ESLint configuration

### **Type Definitions**
- **@types/node 20** - Node.js type definitions
- **@types/react 18** - React type definitions
- **@types/react-dom 18** - React DOM type definitions

---

## Utility Libraries

### **Class Management**
- **class-variance-authority 0.7.0** - Variant-based class management
  - Used for component variants (button styles, etc.)

---

## Image Handling

### **Next.js Image Optimization**
- Built-in image optimization
- External image domains configured:
  - `images.unsplash.com`
  - `via.placeholder.com`

---

## Browser APIs & Features Used

- **Fetch API** - HTTP requests
- **Local Storage** - Client-side storage (for language preferences)
- **Cookies** - Authentication tokens
- **Web APIs** - Various browser APIs for interactions

---

## Architecture Patterns

### **Design Patterns**
- **Component-Based Architecture** - React components
- **Server Components** - Next.js server-side components
- **Client Components** - Interactive React components
- **Context API** - Language context for i18n
- **Custom Hooks** - Reusable logic

### **Code Organization**
- **Feature-based structure** - Organized by features (admin, driver, user)
- **Shared components** - Reusable UI components
- **Layout components** - Page layouts
- **API routes** - Backend endpoints

---

## Responsive Design

- **Mobile-first approach** - Tailwind CSS responsive utilities
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Flexible layouts** - Flexbox and Grid
- **Responsive navigation** - Mobile menu implementation

---

## Internationalization (i18n)

- **Custom i18n implementation** - Language context provider
- **Supported languages**: English, Armenian (Հայերեն), Russian (Русский)
- **Language switcher component** - Custom language selector

---

## Summary

### **Primary Technologies:**
1. **Next.js 14** - Framework
2. **React 18** - UI Library
3. **TypeScript 5** - Language
4. **Tailwind CSS 3** - Styling

### **Key Libraries:**
- Radix UI (UI components)
- Zod (validation)
- Recharts (charts)
- Lucide React (icons)
- date-fns (dates)

### **Total Frontend Dependencies:**
- **Production Dependencies**: 15 packages
- **Development Dependencies**: 10 packages

---

## File Structure (Frontend)

```
app/                    # Next.js App Router
├── (routes)/          # Route pages
├── api/               # API routes
└── layout.tsx         # Root layout

components/            # React components
├── admin/            # Admin components
├── driver/            # Driver components
├── layout/            # Layout components
└── ui/                # UI primitives

lib/                   # Utilities
├── language-context.tsx
├── translations.ts
└── utils.ts
```

---

*Last updated: Based on package.json and project structure*


