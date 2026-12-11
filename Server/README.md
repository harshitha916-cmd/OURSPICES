# OurSpices API

Node.js and Express backend for the OurSpices online spice store. Products, accounts, and orders are stored in MongoDB. Passwords are hashed with bcrypt, and protected routes use a JWT that expires in 7 days.

The shopping cart lives in the browser (`localStorage`). This API does not store carts.

## Setup

1. Install and start MongoDB.
2. From this folder:

```bash
npm install
cp .env.example .env
```

3. Set `JWT_SECRET` in `.env` to a long random string. `CLIENT_URL` is a comma-separated list of allowed browser origins (for example `http://localhost:5173`).
4. Load sample data, then start the server:

```bash
npm run seed
npm run dev
```

`npm start` runs the server without nodemon.

The seed script replaces the product catalog with 15 spices and creates an admin account if one does not already exist:

- Email: `admin@ourspices.com`
- Password: `admin123`

## Environment

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP port (default `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `CLIENT_URL` | Comma-separated origins allowed by CORS |

## Response shape

JSON documents use `id` instead of `_id`. Passwords are never returned. Errors always look like:

```json
{ "message": "What went wrong" }
```

Send a protected request with:

```
Authorization: Bearer <token>
```

Product `price` is the price per 100g. When an order is placed, each item's `price` is that base price multiplied by `weight / 100`, and `totalAmount` is the sum of `price * quantity`. The name, image, and price are copied from the product at checkout. Stock is reduced by the quantity ordered.

## Endpoints

### Health

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/` | Public | Returns `{ "message": "OurSpices API is running" }` |

### Auth

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Create a customer account |
| POST | `/api/auth/login` | Public | Sign in |

Both return:

```json
{
  "user": { "id": "...", "name": "Asha Patel", "email": "asha@example.com", "role": "user" },
  "token": "<jwt>"
}
```

Register body:

```json
{ "name": "Asha Patel", "email": "asha@example.com", "password": "secret12" }
```

`role` is always `user` for new accounts. Password must be at least 6 characters.

Login body:

```json
{ "email": "asha@example.com", "password": "secret12" }
```

### Products

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/products` | Public | List products. Optional `?search=` (name, description, category) and `?category=` |
| GET | `/api/products/:id` | Public | One product |
| POST | `/api/products` | Admin | Create a product |
| PUT | `/api/products/:id` | Admin | Update a product |
| DELETE | `/api/products/:id` | Admin | Delete a product |

Create body:

```json
{
  "name": "Smoked Paprika",
  "description": "Sweet pepper, dried over oak.",
  "price": 4.5,
  "category": "Ground Spices",
  "image": "https://example.com/paprika.jpg",
  "stock": 40
}
```

`price` must be greater than 0. `stock` must be a whole number of 0 or more. `image` must be an `http` or `https` URL. Update accepts any subset of those fields.

A product looks like:

```json
{
  "id": "6740...",
  "name": "Turmeric Powder",
  "description": "...",
  "price": 3.5,
  "category": "Ground Spices",
  "image": "https://...",
  "stock": 120,
  "createdAt": "2026-12-10T00:00:00.000Z",
  "updatedAt": "2026-12-10T00:00:00.000Z"
}
```

### Orders

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/orders` | User | Place an order for the signed-in user |
| GET | `/api/orders/my-orders` | User | List that user's orders, newest first |

Create body:

```json
{
  "items": [
    { "product": "6740...", "weight": 250, "quantity": 1 }
  ],
  "shippingAddress": {
    "fullName": "Asha Patel",
    "email": "asha@example.com",
    "phone": "+1 555 000 1234",
    "address": "12 Rosewood Lane",
    "city": "Austin",
    "zip": "78701"
  }
}
```

`productId` is accepted as an alias of `product`. `weight` is grams (the shop sells 100, 250, and 500). New orders start as `Pending`. Status values are `Pending`, `Shipped`, and `Delivered`.

An order looks like:

```json
{
  "id": "6741...",
  "user": "6740...",
  "items": [
    {
      "product": "6740...",
      "name": "Turmeric Powder",
      "image": "https://...",
      "price": 8.75,
      "weight": 250,
      "quantity": 1
    }
  ],
  "totalAmount": 8.75,
  "shippingAddress": {
    "fullName": "Asha Patel",
    "email": "asha@example.com",
    "phone": "+1 555 000 1234",
    "address": "12 Rosewood Lane",
    "city": "Austin",
    "zip": "78701"
  },
  "status": "Pending",
  "createdAt": "2026-12-10T00:00:00.000Z",
  "updatedAt": "2026-12-10T00:00:00.000Z"
}
```
