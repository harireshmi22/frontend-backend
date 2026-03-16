# Quick Fixes Guide - Critical Production Issues

## 🚨 IMMEDIATE FIXES (Do These First)

### 1. Fix Next.js Configuration

**File**: `next.config.mjs`

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '**',
      },
    ],
  },
  // Remove deprecated experimental.serverActions
  // It's now default in Next.js 16
};

export default nextConfig;
```

### 2. Add Environment Variable Validation

**File**: `src/lib/env.js`

```javascript
// Environment variable validation
const requiredEnvVars = [
  'MONGODB_URI',
  'NEXTAUTH_SECRET',
  'NEXTAUTH_URL',
];

const optionalEnvVars = [
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
];

export function validateEnv() {
  const missing = requiredEnvVars.filter(env => !process.env[env]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
  
  return {
    mongodb: process.env.MONGODB_URI,
    nextAuth: {
      secret: process.env.NEXTAUTH_SECRET,
      url: process.env.NEXTAUTH_URL,
    },
    cloudinary: {
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      apiSecret: process.env.CLOUDINARY_API_SECRET,
    },
  };
}
```

### 3. Add Basic Error Boundary

**File**: `src/components/ErrorBoundary.js`

```javascript
'use client';

import { useState } from 'react';

export default function ErrorBoundary({ children }) {
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState(null);

  const handleError = (error, errorInfo) => {
    console.error('Error caught by boundary:', error, errorInfo);
    setHasError(true);
    setError(error);
    
    // Log to external service here
    // logErrorToService(error, errorInfo);
  };

  const resetError = () => {
    setHasError(false);
    setError(null);
  };

  if (hasError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h2>
          <p className="text-gray-600 mb-4">
            We're sorry, but something unexpected happened. Please try again.
          </p>
          <button
            onClick={resetError}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
          {process.env.NODE_ENV === 'development' && (
            <details className="mt-4 p-4 bg-gray-100 rounded">
              <summary className="cursor-pointer font-semibold">Error Details</summary>
              <pre className="mt-2 text-sm text-red-600 overflow-auto">
                {error?.toString()}
              </pre>
            </details>
          )}
        </div>
      </div>
    );
  }

  return (
    <div onError={handleError}>
      {children}
    </div>
  );
}
```

### 4. Update Layout with Error Boundary

**File**: `src/app/layout.js`

```javascript
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import AuthProvider from "@/context/AuthProvider";
import ErrorBoundary from "@/components/ErrorBoundary";
import { validateEnv } from "@/lib/env";

// Validate environment variables on startup
try {
  validateEnv();
} catch (error) {
  console.error('Environment validation failed:', error.message);
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pandit Ji Collection - Traditional Indian Store",
  description: "Shop authentic traditional Indian products, puja items, and spiritual goods",
  keywords: "indian store, puja items, traditional products, spiritual goods",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        <ErrorBoundary>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                {children}
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
```

### 5. Create Production Environment Template

**File**: `.env.production.example`

```bash
# Production Environment Variables
# Copy this to .env.production and fill in actual values

# MongoDB Atlas Production Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pandit-ji-collection?retryWrites=true&w=majority

# NextAuth Production Configuration
NEXTAUTH_SECRET=your-super-secure-secret-key-min-32-characters-long
NEXTAUTH_URL=https://yourdomain.com

# Cloudinary Production Configuration
CLOUDINARY_CLOUD_NAME=your-production-cloud-name
CLOUDINARY_API_KEY=your-production-api-key
CLOUDINARY_API_SECRET=your-production-api-secret

# Optional: Analytics and Monitoring
# GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
# SENTRY_DSN=https://your-sentry-dsn
```

### 6. Add Basic Dockerfile

**File**: `Dockerfile`

```dockerfile
# Use Node.js 18 LTS
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### 7. Add Docker Compose for Development

**File**: `docker-compose.yml`

```yaml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=${MONGODB_URI}
      - NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
      - NEXTAUTH_URL=${NEXTAUTH_URL}
      - CLOUDINARY_CLOUD_NAME=${CLOUDINARY_CLOUD_NAME}
      - CLOUDINARY_API_KEY=${CLOUDINARY_API_KEY}
      - CLOUDINARY_API_SECRET=${CLOUDINARY_API_SECRET}
    depends_on:
      - mongodb
    restart: unless-stopped

  mongodb:
    image: mongo:6.0
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_ROOT_USERNAME=${MONGO_ROOT_USERNAME}
      - MONGO_INITDB_ROOT_PASSWORD=${MONGO_ROOT_PASSWORD}
      - MONGO_INITDB_DATABASE=pandit-ji-collection
    volumes:
      - mongodb_data:/data/db
    restart: unless-stopped

volumes:
  mongodb_data:
```

### 8. Basic GitHub Actions Workflow

**File**: `.github/workflows/ci-cd.yml`

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run ESLint
      run: npm run lint
    
    - name: Build application
      run: npm run build
      env:
        NEXTAUTH_SECRET: test-secret-key-for-ci
        NEXTAUTH_URL: http://localhost:3000
        MONGODB_URI: mongodb://localhost:27017/test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Deploy to Production
      run: |
        echo "Add your deployment commands here"
        # Example: Deploy to Vercel, AWS, etc.
```

### 9. Add Basic API Rate Limiting

**File**: `src/lib/rateLimit.js`

```javascript
// Simple in-memory rate limiting
const rateLimitMap = new Map();

export function rateLimit(options = {}) {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes
    max = 100, // limit each IP to 100 requests per windowMs
  } = options;

  return function handler(req, res, next) {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const windowStart = now - windowMs;

    if (!rateLimitMap.has(ip)) {
      rateLimitMap.set(ip, { count: 0, resetTime: now + windowMs });
    }

    const clientData = rateLimitMap.get(ip);

    // Reset counter if window has passed
    if (now > clientData.resetTime) {
      clientData.count = 0;
      clientData.resetTime = now + windowMs;
    }

    clientData.count++;

    if (clientData.count > max) {
      return res.status(429).json({
        error: 'Too many requests',
        retryAfter: Math.ceil((clientData.resetTime - now) / 1000),
      });
    }

    next();
  };
}
```

### 10. Update Package.json with Production Scripts

**File**: `package.json`

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "lint:fix": "eslint --fix",
    "type-check": "tsc --noEmit",
    "docker:build": "docker build -t pandit-ji-collection .",
    "docker:run": "docker run -p 3000:3000 pandit-ji-collection",
    "docker:dev": "docker-compose up",
    "docker:prod": "docker-compose -f docker-compose.prod.yml up"
  }
}
```

## 🚀 DEPLOYMENT STEPS

### Quick Deployment to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Add production fixes"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Add environment variables in Vercel dashboard
   - Deploy automatically

3. **Configure Environment Variables in Vercel**
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `NEXTAUTH_SECRET`: Generate a secure random string
   - `NEXTAUTH_URL`: Your Vercel deployment URL
   - `CLOUDINARY_*`: Your Cloudinary credentials

### Manual Deployment Steps

1. **Setup Production Environment**
   ```bash
   cp .env.production.example .env.production
   # Fill in actual values
   ```

2. **Build and Test**
   ```bash
   npm run build
   npm run start
   ```

3. **Deploy with Docker**
   ```bash
   npm run docker:build
   npm run docker:run
   ```

## 📋 POST-DEPLOYMENT CHECKLIST

- [ ] Environment variables are set correctly
- [ ] Database connection is working
- [ ] Authentication is functional
- [ ] Images are loading from Cloudinary
- [ ] All pages are loading without errors
- [ ] Mobile responsiveness is working
- [ ] SSL certificate is installed
- [ ] Basic monitoring is in place

## 🔄 NEXT STEPS

After these quick fixes, focus on:

1. **Testing Suite**: Add Jest + React Testing Library
2. **Advanced Monitoring**: Set up Sentry or similar
3. **Performance Optimization**: Add caching and optimization
4. **Security Audit**: Implement comprehensive security measures
5. **SEO Optimization**: Add proper meta tags and structured data

This should get your application production-ready within a few hours!
