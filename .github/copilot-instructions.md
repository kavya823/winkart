# Winkart E-commerce Platform

This is a full-stack e-commerce application similar to Flipkart with a modern tech stack.

## Project Setup Checklist

- [x] Frontend initialized with Next.js (JavaScript, CSS Modules)
- [x] Backend initialized with Express.js
- [x] MongoDB configuration setup
- [x] Authentication system (Register/Login with JWT)
- [x] Product model and routes
- [x] Cart model and structure
- [x] Frontend components (Navbar, ProductCard)
- [x] CSS Module styling configured

## Quick Start

### Backend
```bash
cd backend
npm install  # Already done
npm run dev  # Start development server on port 5000
```

**Environment Setup**: Create `.env` file with MongoDB URI and JWT secret

### Frontend
```bash
cd frontend
npm install  # Already done
npm run dev  # Start dev server on port 3000
```

## Key Features

- User registration and login with JWT authentication
- Browse products catalog
- Shopping cart functionality
- Responsive design with CSS Modules
- REST API for backend operations

## Database

MongoDB connection required. Update `.env` in backend with your MongoDB URI:
```
MONGODB_URI=mongodb://localhost:27017/winkart
```

## Endpoints

- **Auth**: `/api/auth/register`, `/api/auth/login`
- **Products**: `/api/products`, `/api/products/:id`
- **Health**: `/api/health`

## Next Steps

1. Install MongoDB locally or use MongoDB Atlas
2. Start backend: `npm run dev` in backend folder
3. Start frontend: `npm run dev` in frontend folder
4. Open http://localhost:3000

## Frontend Routes

- `/` - Home page with featured products
- `/products` - Products listing (to be implemented)
- `/cart` - Shopping cart (to be implemented)
- `/login` - Login page (to be implemented)
- `/signup` - Sign up page (to be implemented)

## Development Notes

- Backend runs on port 5000
- Frontend runs on port 3000
- CORS is enabled for frontend-backend communication
- All passwords are hashed with bcryptjs
- JWT tokens expire in 7 days
