# Syntecxhub Product CRUD API

A RESTful Product Management API built using Node.js, Express.js, and MongoDB as part of the Syntecxhub Backend Development Internship.

## Features

- Create a new product
- Get all products
- Get product by ID
- Update product details
- Delete a product
- Filter products by category
- Filter products by price range
- Pagination support
- Input validation
- Error handling

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- dotenv

## Project Structure

```text
Syntecxhub_Product_CRUD_API/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd Syntecxhub_Product_CRUD_API
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

5. Start the server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Create product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

## Query Parameters

**Category Filter**
```text
GET /api/products?category=Electronics
```

**Price Filter**
```text
GET /api/products?minPrice=2000&maxPrice=3000
```

**Pagination**
```text
GET /api/products?page=1&limit=1
```

## API Testing

All API endpoints and filtering features were tested successfully using Postman.

## Internship

**Organization:** Syntecxhub  
**Domain:** Backend Development  
**Project:** Product CRUD API

## Author

Ashish Chaturvedi