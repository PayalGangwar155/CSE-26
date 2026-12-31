# Assignment 1: Product Management REST API

## Run

```bash
npm install
npm start
```

Open http://localhost:3000/products

## Routes
- GET /products, GET /products/:id, GET /products/category/:category
- POST /products, PUT /products/:id, DELETE /products/:id

Sample POST body: `{"name":"Desk","category":"furniture","price":3000,"quantity":5}`

Data is kept in memory and resets on restart.
