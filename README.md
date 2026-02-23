# Prisma User Authentication Demo

This project demonstrates a complete user authentication system using Prisma ORM with PostgreSQL.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory with the following content:
```
DATABASE_URL="postgresql://username:password@localhost:5432/prismademo?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
```

Replace `username`, `password`, and database name with your actual PostgreSQL credentials.

### 3. Generate Prisma Client
```bash
npx prisma generate
```

### 4. Run Database Migration
```bash
npx prisma migrate dev --name init
```

### 5. Run the Demo
```bash
node example.js
```

## Features

- **User Registration**: Sign up new users with name, email, and password
- **User Login**: Authenticate users with email and password
- **Password Hashing**: Secure password storage using bcrypt
- **JWT Authentication**: JSON Web Token generation and verification
- **Database Operations**: Full CRUD operations on user data

## File Structure

- `prisma/schema.prisma` - Prisma database schema with User model
- `authService.js` - Authentication service with signup, login, and user management
- `example.js` - Demonstration script showing all authentication features
- `.env` - Environment variables for database connection and JWT secret

## User Model

The User model includes:
- `id` - Auto-incrementing primary key
- `email` - Unique email address
- `name` - User's full name
- `password` - Hashed password (never stored in plain text)
- `createdAt` - Account creation timestamp
- `updatedAt` - Last update timestamp

## Security Features

- Passwords are hashed using bcrypt with salt rounds
- JWT tokens for secure authentication
- Environment variables for sensitive configuration
- Input validation and error handling
