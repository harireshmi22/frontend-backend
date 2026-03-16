# Pandit Ji Collection - Project Plan

## 1. Project Overview

**Project Name:** Pandit Ji Collection  
**Type:** Full-Stack E-Commerce Web Application  
**Status:** Active Development  
**Version:** 2.0 (Complete Redesign)

### Vision

A modern, production-ready e-commerce platform for a fashion and clothing store. The platform provides customers with a seamless shopping experience and gives administrators powerful tools to manage products, orders, and analytics.

### Objectives

1. Deliver a fast, responsive storefront that works on all devices
2. Provide a comprehensive admin dashboard for store management
3. Ensure data integrity with proper authentication and authorization
4. Optimize performance with caching, indexing, and connection pooling
5. Maintain clean, maintainable code with a consistent design system

---

## 2. Technical Architecture

### System Diagram

```
+--------------------+     +---------------------+     +------------------+
|                    |     |                     |     |                  |
|  Client Browser    +---->+  Next.js Server     +---->+  MongoDB         |
|  (React 19)        |     |  (App Router)       |     |  (Mongoose 9)    |
|                    |     |                     |     |                  |
+--------------------+     +----------+----------+     +------------------+
                                      |
                           +----------+----------+
                           |                     |
                    +------+------+    +---------+---------+
                    |             |    |                   |
                    |  Redis      |    |  Cloudinary       |
                    |  (Cache)    |    |  (Image CDN)      |
                    |             |    |                   |
                    +-------------+    +-------------------+
```

### Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js 16 (App Router) | SSR, API routes, file-based routing |
| UI Library | React 19 | Latest features, improved performance |
| Styling | Tailwind CSS 4 | Utility-first, fast iteration, small bundle |
| Database | MongoDB | Flexible schema for product variants |
| ODM | Mongoose 9 | Schema validation, middleware, population |
| Auth | NextAuth v5 (beta) | First-party Next.js integration, JWT |
| Cache | Redis (ioredis) | Sub-millisecond reads, TTL support |
| Images | Cloudinary | CDN delivery, on-the-fly transformations |

### Design System

**Theme:** Neutral Minimalist  
**Font:** System font stack (Inter preferred)

| Token | Value | Usage |
|-------|-------|-------|
| `neutral-900` | #171717 | Primary text, active nav items |
| `neutral-700` | #404040 | Secondary text |
| `neutral-500` | #737373 | Muted text, placeholders |
| `neutral-200` | #e5e5e5 | Borders, dividers |
| `neutral-100` | #f5f5f5 | Hover backgrounds |
| `neutral-50` | #fafafa | Page backgrounds |
| `white` | #ffffff | Card backgrounds |
| `emerald-600` | #059669 | Success, revenue |
| `blue-600` | #2563eb | Info, orders |
| `violet-600` | #7c3aed | Accent, customers |
| `amber-600` | #d97706 | Warning, products |
| `red-600` | #dc2626 | Error, delete actions |

**Component Patterns:**
- Cards: `rounded-2xl` with `border border-neutral-200/60`
- Inputs: `rounded-xl` with `border-neutral-200`
- Buttons: `rounded-xl` with `font-medium text-[13px]`
- Modals: `rounded-2xl` with `backdrop-blur-sm` overlay
- Toast: Fixed bottom-right, auto-dismiss after 3 seconds

---

## 3. Feature Breakdown

### Phase 1: Core Storefront (Completed)

| Feature | Status | Description |
|---------|--------|-------------|
| Home Page | Done | Hero banner, product swiper, featured deals, new arrivals |
| Shop Page | Done | Product grid with category/brand/color/size/material filters |
| Product Detail | Done | Image gallery, size/color selection, add to cart |
| Cart | Done | Sidebar cart, quantity management, price calculation |
| Checkout | Done | Shipping form, payment method, order summary |
| User Auth | Done | Sign up, login, protected routes |
| Profile | Done | View/edit personal info, shipping address |
| Orders | Done | Order history list, detailed order view |
| Search | Done | Full-text search with results page |
| Wishlist | Done | Add/remove favorites, persistent storage |
| About | Done | Store info page |
| Contact | Done | Contact form with validation |
| 404 Page | Done | Custom not-found page |

### Phase 2: Admin Dashboard (Completed)

| Feature | Status | Description |
|---------|--------|-------------|
| Admin Layout | Done | Sidebar navigation, top navbar, route protection |
| Dashboard | Done | Stats cards, recent orders, revenue overview |
| Product CRUD | Done | Create, edit, delete with image upload |
| Order Management | Done | Status tabs, inline status updates |
| Customer View | Done | Customer list with contact info and order totals |
| Team Management | Done | Admin user list, add new admins |
| Analytics | Done | Revenue chart, delivery rate, order breakdown |
| Settings | Done | Store info, shipping/tax configuration |
| Admin Login | Done | Dedicated auth page for admin access |

### Phase 3: Performance & Infrastructure (Completed)

| Feature | Status | Description |
|---------|--------|-------------|
| Redis Caching | Done | Product query caching with TTL |
| MongoDB Indexes | Done | Compound indexes on key query patterns |
| Connection Pooling | Done | Persistent connections, max pool size 10 |
| Rate Limiting | Done | API rate limiting middleware |
| Error Boundaries | Done | Graceful error handling in UI |
| Docker Support | Done | Dockerfile and docker-compose configs |

### Phase 4: Future Enhancements (Planned)

| Feature | Priority | Description |
|---------|----------|-------------|
| Payment Gateway | High | Integrate Razorpay/Stripe for online payments |
| Email Notifications | High | Order confirmation, status update emails |
| Image Gallery | Medium | Multi-image product display with zoom |
| Review System | Medium | Customer product reviews and ratings |
| Coupon System | Medium | Discount codes and promotional pricing |
| Inventory Alerts | Medium | Low stock notifications for admins |
| Export Reports | Low | CSV/PDF export for orders and analytics |
| Multi-language | Low | Hindi and English language support |
| PWA Support | Low | Offline access, push notifications |
| Social Login | Low | Google, Facebook authentication |

---

## 4. Database Design

### Collections

#### Products Collection

```
Fields: name, description, price, originalPrice, category, brand,
        gender, size, color, material, image, images[], stock,
        rating, reviews, featured, isNewArrival, discount

Indexes:
  - { category: 1, createdAt: -1 }    // Category pages
  - { brand: 1, category: 1 }         // Brand + category filter
  - { category: 1, price: 1 }         // Category + price sort
  - { featured: 1 }                   // Featured section
  - { isNewArrival: 1 }               // New arrivals section
  - { price: 1 }                      // Price range filter
  - { name: 'text', brand: 'text', category: 'text' }  // Search
```

#### Orders Collection

```
Fields: user (ref), orderItems[], shippingAddress{}, paymentMethod,
        status, totalPrice, taxPrice, shippingPrice, itemsPrice

Indexes:
  - { user: 1, createdAt: -1 }        // User order history
  - { status: 1 }                     // Admin status filter
  - { createdAt: -1 }                 // Recent orders
```

#### Users Collection

```
Fields: name, email (unique), password (hashed), role,
        phone, address{}

Indexes:
  - { email: 1 } (unique)             // Login lookup
  - { role: 1 }                       // Admin filtering
```

#### Carts Collection

```
Fields: user (ref), items[{ product (ref), quantity, size, color }]
```

#### Wishlists Collection

```
Fields: user (ref), products[] (ref)
```

### Data Flow

1. **Product Browsing**: Client -> API -> Redis (check cache) -> MongoDB (on miss) -> Redis (store) -> Client
2. **Order Creation**: Client -> API -> MongoDB (create order) -> MongoDB (update stock) -> Redis (invalidate product cache)
3. **Admin Updates**: Client -> API -> MongoDB (update) -> Redis (invalidate related caches)

---

## 5. API Design

### Authentication Flow

```
Sign Up:  POST /api/auth/signup     -> Create user -> Return success
Login:    POST /api/auth/signin     -> Validate credentials -> Issue JWT
Session:  GET  /api/auth/session    -> Validate JWT -> Return user data
```

### Endpoint Architecture

All endpoints follow REST conventions:

```
GET    /api/products          -> List (paginated, filtered, cached)
POST   /api/products          -> Create (admin only)
GET    /api/products/:id      -> Read single
PUT    /api/products/:id      -> Update (admin only)
DELETE /api/products/:id      -> Delete (admin only)

GET    /api/orders            -> List (scoped by role)
POST   /api/orders            -> Create (authenticated)
GET    /api/orders/:id        -> Read single
PATCH  /api/orders/:id        -> Update status (admin only)

GET    /api/admin/stats       -> Dashboard aggregates (admin only)
```

### Response Format

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5
  },
  "source": "cache"
}
```

---

## 6. Security

| Measure | Implementation |
|---------|---------------|
| Password Hashing | bcryptjs with salt rounds |
| JWT Tokens | NextAuth v5 with AUTH_SECRET |
| Route Protection | Middleware checks for admin routes |
| Input Validation | Server-side validation on all API routes |
| Rate Limiting | Custom middleware to prevent abuse |
| CORS | Next.js built-in CORS handling |
| XSS Prevention | React auto-escaping, no dangerouslySetInnerHTML |

---

## 7. Caching Strategy

### Redis Cache Layers

| Data | TTL | Key Pattern | Invalidation |
|------|-----|-------------|-------------|
| Product listings | 300s | `products:query:{params}` | On product create/update/delete |
| Product detail | 300s | `products:{id}` | On product update/delete |
| Dashboard stats | 60s | `admin:stats` | On order/product changes |

### Cache Miss Handling

```
1. Check Redis for cached data
2. If hit -> return cached data (source: "cache")
3. If miss -> query MongoDB
4. Store result in Redis with TTL
5. Return data (source: "database")
6. If Redis unavailable -> query MongoDB directly (graceful degradation)
```

---

## 8. Deployment Plan

### Development

```bash
npm run dev            # Start dev server with hot reload
```

### Staging

```bash
docker-compose up -d   # Full stack with MongoDB + Redis
```

### Production Checklist

- [ ] Set all environment variables
- [ ] Enable MongoDB Atlas with connection string
- [ ] Configure Redis (Upstash or Redis Cloud)
- [ ] Set up Cloudinary account for images
- [ ] Generate strong AUTH_SECRET
- [ ] Run database index creation script
- [ ] Configure custom domain
- [ ] Enable HTTPS
- [ ] Set up monitoring and error tracking
- [ ] Configure backup strategy for MongoDB

### Recommended Hosting

| Service | Component | Tier |
|---------|-----------|------|
| Vercel | Next.js App | Pro |
| MongoDB Atlas | Database | M10+ |
| Upstash | Redis Cache | Pay-as-you-go |
| Cloudinary | Image CDN | Free/Plus |

---

## 9. Testing Strategy

| Type | Tool | Coverage |
|------|------|----------|
| API Testing | Manual (Postman/Thunder Client) | All endpoints |
| Integration | Node.js test scripts | Order flow, auth flow |
| Performance | Redis benchmarking script | Cache hit rates |
| UI | Browser DevTools | Responsive, accessibility |

### Key Test Scenarios

1. **User Registration** - Sign up, verify login, check session
2. **Product CRUD** - Create, read, update, delete product
3. **Order Flow** - Add to cart, checkout, verify order created
4. **Admin Access** - Verify non-admins cannot access admin routes
5. **Cache Behavior** - First request (DB), second request (cache)
6. **Error Handling** - Invalid input, network failures, missing data

---

## 10. Team & Maintenance

### Code Conventions

- **Components**: PascalCase (`ProductModal.jsx`)
- **API Routes**: kebab-case directories (`/api/products/[id]`)
- **Utilities**: camelCase (`dbConnect.js`)
- **CSS**: Tailwind utility classes (no custom CSS files except globals)
- **State Management**: React Context for global state (Auth, Cart, Wishlist)

### File Organization Rules

1. Page components go in `src/app/[route]/page.jsx`
2. Shared components go in `src/app/components/` or `src/components/`
3. Admin components go in `src/app/admin/components/`
4. API routes go in `src/app/api/[resource]/route.js`
5. Database models go in `src/models/`
6. Utility functions go in `src/lib/`

### Monitoring

- Check Redis connection status in server logs
- Monitor MongoDB query performance with Atlas profiler
- Track API response times in browser Network tab
- Review error boundaries for uncaught exceptions

---

*Document last updated: June 2025*