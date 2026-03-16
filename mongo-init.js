// MongoDB initialization script
// This script runs when the MongoDB container starts for the first time

// Switch to the pandit-ji-collection database
db = db.getSiblingDB('pandit-ji-collection');

// Create a user for the application
db.createUser({
  user: 'panditji',
  pwd: 'pandit123',
  roles: [
    {
      role: 'readWrite',
      db: 'pandit-ji-collection'
    }
  ]
});

// Create collections and indexes for better performance
db.createCollection('products');
db.products.createIndex({ "name": "text", "description": "text", "brand": "text", "category": "text" });
db.products.createIndex({ "category": 1 });
db.products.createIndex({ "brand": 1 });
db.products.createIndex({ "price": 1 });
db.products.createIndex({ "createdAt": -1 });

// Create users collection
db.createCollection('users');
db.users.createIndex({ "email": 1 }, { unique: true });

// Create orders collection
db.createCollection('orders');
db.orders.createIndex({ "userId": 1 });
db.orders.createIndex({ "createdAt": -1 });

// Create cart collection
db.createCollection('cart');
db.cart.createIndex({ "userId": 1 });

print('MongoDB initialized successfully for Pandit Ji Collection');
