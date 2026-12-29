const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory data (resets when the server restarts)
let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 55000, quantity: 10 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, quantity: 25 },
  { id: 3, name: "Office Chair", category: "Furniture", price: 4500, quantity: 8 },
];
let nextId = 4;

const findIndexById = (id) => products.findIndex((p) => p.id === Number(id));

const notFound = (res, id) =>
  res.status(404).json({ error: `Product with ID ${id} not found` });

// Returns an error message, or null if the body is valid
function validate(body) {
  const { name, category, price, quantity } = body || {};
  if (typeof name !== "string" || !name.trim()) return "name is required";
  if (typeof category !== "string" || !category.trim()) return "category is required";
  if (typeof price !== "number" || price < 0) return "price must be a non-negative number";
  if (!Number.isInteger(quantity) || quantity < 0) return "quantity must be a non-negative integer";
  return null;
}

// Display all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Filter products by category (case-insensitive)
app.get("/products/category/:category", (req, res) => {
  const { category } = req.params;
  const result = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
  if (result.length === 0) {
    return res.status(404).json({ error: `Category '${category}' not found` });
  }
  res.json(result);
});

// Display a particular product
app.get("/products/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return notFound(res, req.params.id);
  res.json(products[index]);
});

// Add a new product (the server assigns the id)
app.post("/products", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const { name, category, price, quantity } = req.body;
  const product = { id: nextId++, name: name.trim(), category: category.trim(), price, quantity };
  products.push(product);
  res.status(201).json({ message: "Product added successfully", product });
});

// Update an existing product (send only the fields to change)
app.put("/products/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return notFound(res, req.params.id);

  const current = products[index];
  const updated = { ...current, ...req.body, id: current.id };
  const error = validate(updated);
  if (error) return res.status(400).json({ error });

  const { id, name, category, price, quantity } = updated;
  products[index] = { id, name: name.trim(), category: category.trim(), price, quantity };
  res.json({ message: "Product updated successfully", product: products[index] });
});

// Delete a product
app.delete("/products/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return notFound(res, req.params.id);

  const [deleted] = products.splice(index, 1);
  res.json({ message: "Product deleted successfully", product: deleted });
});

// Malformed JSON
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  next(err);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));