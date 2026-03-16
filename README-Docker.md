# 🐳 Docker Setup for Pandit Ji Collection

This guide will help you set up the entire Pandit Ji Collection application using Docker containers.

## 📋 Prerequisites

- Docker Desktop installed and running
- Docker Compose installed
- Git (for cloning if needed)

## 🚀 Quick Start

### 1. Build and Start All Services

```bash
# Navigate to project directory
cd pandit-ji-collection-store

# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up --build -d
```

### 2. Access Your Application

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3000/api/products
- **MongoDB**: mongodb://admin:password123@localhost:27017
- **Redis**: redis://:redis123@localhost:6379

## 🏗️ Services Included

### 📦 Application Container

- **Next.js 16** with Turbopack
- **Node.js 18 Alpine** base image
- **Port**: 3000
- **Health Check**: Every 30 seconds

### 🗄️ MongoDB Container

- **MongoDB 7.0**
- **Port**: 27017
- **Credentials**: admin/password123
- **Database**: pandit-ji-collection
- **Persistent Storage**: Yes

### 🔴 Redis Container

- **Redis 7.2 Alpine**
- **Port**: 6379
- **Password**: redis123
- **Persistent Storage**: Yes

## 🛠️ Development vs Production

### Development Mode

```bash
# Run with hot reload and development environment
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

### Production Mode

```bash
# Optimized production build
docker-compose up --build
```

## 📁 Important Files

- `Dockerfile` - Multi-stage build for Next.js app
- `docker-compose.yml` - Production services configuration
- `.dockerignore` - Files excluded from Docker build
- `mongo-init.js` - MongoDB initialization script

## 🔧 Environment Variables

The application uses these environment variables:

```bash
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://admin:password123@mongodb:27017/pandit-ji-collection?authSource=admin
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=redis123
REDIS_DB=0
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
```

## 🔍 Testing the Setup

### Test API Endpoints

```bash
# Test products API
curl http://localhost:3000/api/products

# Test search functionality
curl "http://localhost:3000/api/products?search=blazer"

# Test individual product
curl http://localhost:3000/api/products/1
```

### Test Redis Caching

```bash
# First request (cache miss)
curl "http://localhost:3000/api/products?search=blazer"

# Second request (cache hit)
curl "http://localhost:3000/api/products?search=blazer"
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Check what's using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /F /PID [PID]
```

### Container Issues

```bash
# View logs
docker-compose logs app
docker-compose logs mongodb
docker-compose logs redis

# Restart specific service
docker-compose restart app

# Rebuild and restart
docker-compose up --build --force-recreate
```

### Database Connection Issues

```bash
# Check MongoDB container
docker exec -it pandit-ji-mongodb mongosh

# Check Redis container
docker exec -it pandit-ji-redis redis-cli
AUTH redis123
INFO server
```

## 📊 Monitoring

### Health Checks

```bash
# Check all services status
docker-compose ps

# Check application health
curl http://localhost:3000/api/products
```

### Logs

```bash
# Follow all logs
docker-compose logs -f

# Follow specific service logs
docker-compose logs -f app
```

## 🔄 Updating the Application

```bash
# Pull latest changes
git pull

# Rebuild and restart
docker-compose up --build --force-recreate
```

## 🧹 Cleanup

```bash
# Stop and remove all containers
docker-compose down

# Remove volumes (WARNING: This deletes all data!)
docker-compose down -v

# Remove images
docker system prune -a
```

## 🔐 Security Notes

- Change default passwords in production
- Use environment files for sensitive data
- Enable HTTPS in production
- Regularly update base images

## 📈 Performance Tips

- Redis caching is enabled for 2 hours
- MongoDB indexes are pre-configured
- Next.js standalone build for smaller image
- Health checks ensure service reliability

---

**🎉 Your Pandit Ji Collection is now running in Docker with Redis caching and MongoDB persistence!**
