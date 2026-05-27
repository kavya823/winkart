# Winkart - E-commerce Platform

A full-stack e-commerce application like Flipkart built with modern web technologies.

## Project Structure

```
winkart/
├── frontend/          # Next.js React frontend
│   ├── app/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── page.js
│   │   └── layout.js
│   ├── package.json
│   └── ...
├── backend/           # Express.js backend
│   ├── models/        # MongoDB models
│   ├── routes/        # API routes
│   ├── middleware/    # Authentication middleware
│   ├── config/        # Database configuration
│   ├── index.js
│   └── package.json
├── README.md
└── .github/
    └── copilot-instructions.md
```

## Tech Stack

### Frontend
- **Next.js** - React framework with App Router
- **JavaScript** - Programming language
- **CSS Modules** - Component-scoped styling

### Backend
- **Express.js** - Node.js web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or connection URI

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Create `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/winkart
JWT_SECRET=your_jwt_secret_key_change_this
PORT=5000
NODE_ENV=development
```

3. Start the backend:
```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Start the development server:
```bash
npm run dev
```

Frontend runs on `http://localhost:3000`

## Features

- ✅ User Authentication (Register/Login)
- ✅ Product Catalog
- ✅ Shopping Cart
- ✅ Responsive Design
- ✅ JWT-based Authorization
- ✅ MongoDB Integration

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)

## Development

### Frontend
- Uses Next.js 15+ with App Router
- CSS Modules for styling
- React Hooks for state management

### Backend
- RESTful API with Express.js
- MongoDB for data persistence
- JWT middleware for protected routes

## Future Enhancements

- Product search and filtering
- Advanced cart management
- Order management system
- Payment integration
- Admin dashboard
- Product reviews and ratings
- Wishlist functionality
- User profile management

## License

This project is open source and available under the MIT License.
