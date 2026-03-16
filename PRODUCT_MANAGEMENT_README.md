# Product Management System - Admin Panel

## Overview
This is a complete admin product management system for your e-commerce website with full CRUD functionality, search, filter, and database integration.

## Features Implemented

### 1. **Product Management Page** (`/admin/products`)
- View all products in a responsive grid layout
- Add new products
- Edit existing products
- Delete products
- Real-time search functionality
- Filter by category
- Filter by brand
- Pagination support
- Loading and error states

### 2. **Product Modal Component** (`ProductModal.jsx`)
Complete form for adding/editing products with:
- Product name (required)
- Product description (required)
- Price (required)
- Original price
- Category selection (required)
- Brand
- Stock quantity (required)
- Discount percentage
- Product image upload with preview
- Gender selection (Men, Women, Unisex)
- Size
- Color
- Material
- Featured product toggle
- New product toggle
- Form validation with error messages

### 3. **API Routes**

#### GET/POST `/api/products`
- **GET**: Fetch all products with filters and pagination
- **POST**: Create a new product
- Query parameters: `search`, `category`, `brand`, `page`, `limit`

#### GET/PUT/DELETE `/api/products/[id]`
- **GET**: Fetch a single product by ID
- **PUT**: Update a product
- **DELETE**: Delete a product

### 4. **Database Integration**
- Uses MongoDB with Mongoose
- Connected to your existing database
- Fully integrated with your Product model

## File Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── products/
│   │   │   └── page.jsx          # Main products management page
│   │   └── components/
│   │       └── ProductModal.jsx   # Product form component
│   └── api/
│       └── products/
│           ├── route.js           # GET/POST products
│           └── [id]/
│               └── route.js       # GET/PUT/DELETE individual product
└── models/
    └── Product.js                 # Product schema
```

## How to Use

### Adding a Product
1. Click the "Add Product" button in the header
2. Fill in all required fields:
   - Product Name
   - Description
   - Price
   - Category
   - Stock Quantity
3. Upload a product image
4. Fill optional fields (brand, gender, size, color, material, etc.)
5. Toggle "Featured" or "New" if applicable
6. Click "Add Product" to save

### Editing a Product
1. Hover over a product card
2. Click the edit icon (pencil)
3. Modify the product details
4. Click "Update Product" to save changes

### Deleting a Product
1. Hover over a product card
2. Click the delete icon (trash)
3. Confirm the deletion

### Searching Products
1. Use the search input to find products by:
   - Product name
   - Description
   - Brand name

### Filtering Products
1. Use the "All Categories" dropdown to filter by category
2. Use the "All Brands" dropdown to filter by brand
3. Combine search and filters for refined results

## Product Fields Explained

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| name | String | Yes | Product name |
| description | String | Yes | Product description |
| price | Number | Yes | Current selling price |
| originalPrice | Number | No | Original price (for discount display) |
| category | String | Yes | Product category |
| brand | String | No | Brand name |
| gender | String | No | Target gender (Men, Women, Unisex) |
| size | String | No | Available sizes |
| color | String | No | Product color |
| material | String | No | Material composition |
| image | String | No | Main product image (base64) |
| stock | Number | Yes | Available stock quantity |
| featured | Boolean | No | Mark as featured product |
| isNew | Boolean | No | Mark as new product |
| discount | Number | No | Discount percentage |

## Validation

The system includes comprehensive validation:
- Required fields must be filled
- Price must be a positive number
- Stock must be non-negative
- Images are converted to base64 for storage
- Form prevents submission with incomplete data
- Error messages guide users to fix issues

## API Response Format

All API responses follow this format:

```json
{
  "success": true,
  "data": { /* product object */ },
  "message": "Operation completed successfully"
}
```

## Error Handling

- Network errors are caught and displayed
- Database errors are logged to console
- User-friendly error messages in the UI
- Success notifications appear after operations

## Performance Features

- Lazy loading with Next.js Image component
- Debounced search and filter operations
- Efficient database queries with MongoDB
- Responsive grid layout for all screen sizes

## Categories Supported

Current categories in your Product model:
- Top Wear
- Bottom Wear
- Footwear
- Accessories
- Outerwear

You can add more by modifying the `categories` array in ProductModal.jsx

## Environment Variables Needed

Make sure your `.env.local` contains:
```
MONGODB_URI=your_mongodb_connection_string
```

## Security Notes

- Admin authentication is required (checked via localStorage)
- Product data is validated on both client and server
- Use HTTPS in production
- Implement proper authentication tokens in production

## Future Enhancements

Possible improvements:
- Bulk upload for products
- CSV import/export
- Product variants
- Inventory tracking
- Analytics dashboard
- Product reviews management
- Image optimization and CDN integration
- Audit logs for product changes

## Troubleshooting

### Products not loading?
- Check MongoDB connection in `.env.local`
- Verify admin authentication token in localStorage
- Check browser console for error messages

### Image not saving?
- Ensure image is properly converted to base64
- Check image file size (limit to < 5MB)
- Verify database has enough storage

### API errors?
- Check Network tab in browser DevTools
- Verify API route structure matches Next.js requirements
- Check server logs for detailed error messages

## Support

For issues or questions:
1. Check the browser console for error messages
2. Verify all environment variables are set
3. Ensure MongoDB is running and connected
4. Check that all files are in correct directories
