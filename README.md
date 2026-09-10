# E-Commerce Backend API

Backend REST API untuk aplikasi e-commerce sederhana yang dibangun menggunakan Node.js, Express.js, Prisma ORM, dan PostgreSQL.

Project ini dibuat untuk menerapkan konsep backend seperti REST API, authentication, authorization, validation, transaction, pagination, dan database relationship.

## Features

### Authentication

* User registration
* User login
* JWT access token
* JWT refresh token
* Refresh token rotation
* Logout
* Get current user profile
* Change password
* Revoke refresh tokens after password change

### Product

* Get all products
* Get product by ID
* Create product
* Update product
* Delete product
* Search product
* Filter by category
* Filter by price range
* Sorting
* Pagination

### Category

* Get all categories
* Get category by ID
* Create category
* Update category
* Delete category

### Cart

* Get user cart
* Add product to cart
* Update cart item
* Delete cart item
* User ownership validation

### Order

* Checkout cart
* Get user orders
* Get order by ID
* Cancel order
* Process order
* Complete order
* Automatic stock reduction during checkout
* Restore stock when an order is cancelled

### Payment

* Create payment
* Pay payment
* Payment webhook
* Payment status handling
* Order status update through payment webhook

### Security

* JWT authentication
* Role-based authorization
* User ownership validation
* Request validation using Zod
* Rate limiting
* CORS
* Helmet
* Webhook signature verification
* Centralized error handling

## Tech Stack

* Node.js
* Express.js
* Prisma ORM
* PostgreSQL
* JWT
* bcrypt
* Zod
* Swagger / OpenAPI
* Helmet
* CORS

## Project Structure

```text
src/
├── config/
├── controllers/
├── docs/
├── errors/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── utils/
├── validators/
├── generated/
└── app.js

prisma/
└── schema.prisma

.env
.env.example
.gitignore
package.json
README.md
```

## Architecture

The project uses a layered architecture:

```text
Request
   ↓
Routes
   ↓
Middleware
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Prisma
   ↓
PostgreSQL
```

### Controller

Handles HTTP requests and responses.

### Service

Contains business logic such as checkout, payment processing, stock management, and order status transitions.

### Repository

Handles database operations using Prisma.

### Middleware

Handles cross-cutting concerns such as authentication, authorization, validation, rate limiting, and webhook verification.

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file based on `.env.example`.

Example:

```env
PORT=3000

DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce

JWT_SECRET=your_access_token_secret
JWT_EXPIRES_IN=15m

JWT_REFRESH_SECRET=your_refresh_token_secret
JWT_REFRESH_EXPIRES_IN=7d

WEBHOOK_SECRET=your_webhook_secret
```

Do not commit `.env` to the repository.

## Database Setup

Make sure PostgreSQL is running.

Run Prisma migration:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

## Running the Project

Development:

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

## API Documentation

Swagger UI is available at:

```text
http://localhost:3000/api-docs
```

Swagger provides documentation and an interface for testing the available API endpoints.

## Authentication

Protected endpoints require a JWT access token.

Add the token to the request header:

```text
Authorization: Bearer <access_token>
```

Some endpoints require an administrator role.

## Order Flow

The main e-commerce flow is:

```text
Register
   ↓
Login
   ↓
Add Product to Cart
   ↓
Checkout
   ↓
Create Payment
   ↓
Pay
   ↓
Payment Webhook
   ↓
Order PAID
   ↓
Admin Process Order
   ↓
Order PROCESSING
   ↓
Admin Complete Order
   ↓
Order COMPLETED
```

If checkout fails because of insufficient stock, the transaction is rolled back and the cart remains unchanged.

## Error Response

General errors use the following format:

```json
{
  "message": "Product not found"
}
```

Validation errors:

```json
{
  "message": "Validation failed",
  "errors": []
}
```

## Git Ignore

The following files are excluded from version control:

```text
node_modules/
.env
/src/generated/prisma
```

Environment variables should be configured through `.env` and `.env.example` should contain only example values.

## Author

Leonardi Wijaya
