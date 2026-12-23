# 🛍️ Product Management API

A RESTful Product Management API built using **Node.js, Express.js, MongoDB, and Mongoose**. This backend provides APIs to manage products, including creating, retrieving, searching, filtering, and soft deleting products.

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- REST API

## 📌 Base URL

```http
http://localhost:3000
```

## ✨ Features

- Create new products.
- Retrieve all products.
- Retrieve individual products by ID.
- Search products using keywords.
- Filter products by category, brand, and price.
- Support product variants (size, color, stock, and price).
- Manage product discounts.
- Support product tags.
- Soft delete products.
- Automatic timestamps using Mongoose.

---

## 📦 Product Schema

| Field | Type | Description |
|---|---|---|
| name | String | Product name |
| description | String | Product description |
| shortDescription | String | Short product description |
| brand | String | Product brand |
| category | String | Product category |
| price | Number | Original price |
| discountPrice | Number | Discounted price |
| currency | String | Currency (INR, USD, etc.) |
| variants | Array | Product variations |
| variants.size | String | Product size |
| variants.color | String | Product color |
| variants.stock | Number | Available stock |
| variants.price | Number | Variant price |
| tags | Array | Product tags |
| status | String | Product status |
| isDeleted | Boolean | Soft deletion status |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

### Example Product Object

```json
{
  "name": "Nike Air Max",
  "description": "Comfortable sports shoes for everyday use.",
  "shortDescription": "Premium running shoes",
  "brand": "Nike",
  "category": "Footwear",
  "price": 12000,
  "discountPrice": 9000,
  "currency": "INR",
  "variants": [
    {
      "size": "UK 8",
      "color": "Black",
      "stock": 10,
      "price": 9000
    },
    {
      "size": "UK 9",
      "color": "White",
      "stock": 5,
      "price": 9500
    }
  ],
  "tags": ["shoes", "sports", "running"],
  "status": "active",
  "isDeleted": false
}
```

---

# 📚 API Documentation

## 1. Get All Products

**Method:** `GET`

**Endpoint:**
```http
GET /v1/products
```

**Description:** Retrieve all products from the database.

**Request Body:** Not required.

**Success Response: `200 OK`**

```json
{
  "status": true,
  "message": "Products fetched successfully",
  "total": 1,
  "data": [
    {
      "_id": "product_id",
      "name": "Nike Air Max",
      "brand": "Nike",
      "category": "Footwear",
      "price": 12000,
      "discountPrice": 9000
    }
  ]
}
```

## 2. Create Product

**Method:** `POST`

**Endpoint:**
```http
POST /v1/create/products
```

**Headers:**
```http
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Nike Air Max",
  "description": "Comfortable sports shoes",
  "shortDescription": "Premium running shoes",
  "brand": "Nike",
  "category": "Footwear",
  "price": 12000,
  "discountPrice": 9000,
  "currency": "INR",
  "variants": [
    {
      "size": "UK 8",
      "color": "Black",
      "stock": 10,
      "price": 9000
    }
  ],
  "tags": ["shoes", "sports"],
  "status": "active",
  "isDeleted": false
}
```

**Success Response: `201 Created`**

```json
{
  "status": true,
  "message": "Product created successfully",
  "data": {
    "_id": "product_id",
    "name": "Nike Air Max",
    "brand": "Nike",
    "category": "Footwear",
    "price": 12000,
    "discountPrice": 9000
  }
}
```

## 3. Get Product By ID

**Method:** `GET`

**Endpoint:**
```http
GET /v1/products/:id
```

**Example:**
```http
GET /v1/products/65a123456789
```

**Description:** Retrieve a specific product using its MongoDB ID.

**Request Body:** Not required.

**Success Response: `200 OK`**

```json
{
  "status": true,
  "message": "Product fetched successfully",
  "data": {
    "_id": "65a123456789",
    "name": "Nike Air Max",
    "brand": "Nike",
    "category": "Footwear",
    "price": 12000,
    "discountPrice": 9000
  }
}
```

## 4. Soft Delete Product

**Method:** `PUT`

**Endpoint:**
```http
PUT /v1/products/:id
```

**Example:**
```http
PUT /v1/products/65a123456789
```

**Description:** Soft delete a product by setting `isDeleted` to `true`, rather than permanently removing it from MongoDB.

**Request Body:** Not required, assuming the controller uses the product ID.

**Expected Success Response: `200 OK`**

```json
{
  "status": true,
  "message": "Product deleted successfully"
}
```

## 5. Search Products

**Method:** `GET`

**Endpoint:**
```http
GET /v1/search/products/:query
```

**Example:**
```http
GET /v1/search/products/Nike
```

**Description:** Search products using a keyword.

**URL Parameters:**

| Parameter | Type | Description |
|---|---|---|
| query | String | Product search keyword |

**Success Response: `200 OK`**

```json
{
  "status": true,
  "message": "Product fetched successfully",
  "total": 1,
  "data": [
    {
      "name": "Nike Air Max",
      "brand": "Nike",
      "category": "Footwear",
      "price": 12000
    }
  ]
}
```

## 6. Filter Products

**Method:** `GET`

**Endpoint:**
```http
GET /v1/filter/products
```

**Description:** Filter products by category, brand, and exact price.

**Query Parameters:**

| Parameter | Type | Description | Example |
|---|---|---|---|
| category | String | Filter by category | Footwear |
| brand | String | Filter by brand | Nike |
| price | Number | Exact product price | 9000 |

**Examples:**

Filter by category:
```http
GET /v1/filter/products?category=Footwear
```

Filter by brand:
```http
GET /v1/filter/products?brand=Nike
```

Filter by exact price:
```http
GET /v1/filter/products?price=9000
```

Combined filtering:
```http
GET /v1/filter/products?category=Footwear&brand=Nike&price=9000
```

**Success Response: `200 OK`**

```json
{
  "status": true,
  "message": "Products filtered successfully",
  "total": 1,
  "data": [
    {
      "name": "Nike Air Max",
      "brand": "Nike",
      "category": "Footwear",
      "price": 9000
    }
  ]
}
```

---

## 📊 API Endpoint Summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/v1/products` | Get all products |
| POST | `/v1/create/products` | Create a product |
| GET | `/v1/products/:id` | Get product by ID |
| PUT | `/v1/products/:id` | Soft delete product |
| GET | `/v1/search/products/:query` | Search products |
| GET | `/v1/filter/products` | Filter products |

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to Project

```bash
cd product-management-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Start Production Server

```bash
npm start
```

---

## 📁 Project Structure

```text
product-management-api/
│
├── controller/
│   └── product.controller.js
│
├── models/
│   └── product.model.js
│
├── routes/
│   └── product.routes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## 🧪 API Testing

All endpoints can be tested using **Postman**.

1. Start the backend server.
2. Open Postman.
3. Select the required HTTP method.
4. Enter the API endpoint using `http://localhost:3000`.
5. Add the request body for POST requests.
6. Click Send.
7. Verify the response and HTTP status code.

## ⚠️ Error Handling

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Product created successfully |
| 400 | Bad request |
| 404 | Product not found |
| 500 | Internal server error |

**Example Error Response:**

```json
{
  "status": false,
  "message": "Product not found"
}
```

## 🔒 Environment & Security

- Store MongoDB credentials in environment variables.
- Add `.env` to `.gitignore`.
- Validate incoming request data.
- Validate MongoDB ObjectIds before database operations.
- Exclude soft-deleted products from normal product listings.

## 👨‍💻 Author

**Tanmoy Das**

MERN Stack Developer

## 📄 License

This project is licensed under the MIT License.

---

⭐ If you find this project useful, feel free to star the repository!
