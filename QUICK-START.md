# 🚀 Quick Start Guide

## Option 1: Docker Setup (Recommended)

**Prerequisites**: Docker Desktop installed and running

```bash
# 1. Start MongoDB and Redis containers
docker-compose -f docker-compose-simple.yml up -d

# 2. Set environment variables
# Create .env.local file:
MONGODB_URI=mongodb://admin:password123@localhost:27017/pandit-ji-collection?authSource=admin
REDIS_HOST=127.0.0.1
REDIS_PORT=6380
REDIS_PASSWORD=redis123
REDIS_DB=0

# 3. Install dependencies
npm install

# 4. Build the project
npm run build

# 5. Start the application
npm start
```

## Option 2: Local Development

```bash
# 1. Install MongoDB locally
# Download from: https://www.mongodb.com/try/download/community

# 2. Install Redis locally
# Download from: https://redis.io/download

# 3. Set environment variables
MONGODB_URI=mongodb://localhost:27017/pandit-ji-collection
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# 4. Install and run
npm install
npm run dev
```

## Option 3: Production Docker (Full Setup)

```bash
# Requires Docker Desktop
docker-compose up --build
```

## Access Points

- **Application**: http://localhost:3000
- **API**: http://localhost:3000/api/products
- **MongoDB**: localhost:27017
- **Redis**: localhost:6379

## Test Redis Caching

```bash
# First request (cache miss)
curl "http://localhost:3000/api/products?search=blazer"

# Second request (cache hit) - should be faster
curl "http://localhost:3000/api/products?search=blazer"
```
