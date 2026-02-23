# Land & Student Management System - Backend

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file in the backend directory with the following variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/land_student_management
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

## Run Development Server

```bash
npm run dev
```

## Run Production Server

```bash
npm start
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Students
- GET `/api/students` - Get all students
- GET `/api/students/:id` - Get student by ID
- POST `/api/students` - Create new student
- PUT `/api/students/:id` - Update student
- DELETE `/api/students/:id` - Delete student

### Lands
- GET `/api/lands` - Get all lands
- GET `/api/lands/:id` - Get land by ID
- POST `/api/lands` - Create new land
- PUT `/api/lands/:id` - Update land
- DELETE `/api/lands/:id` - Delete land

## Technology Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
