const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', category: 'electronics', price: 55000, quantity: 10 },
  { id: 2, name: 'Office Chair', category: 'furniture', price: 4500, quantity: 25 },
  { id: 3, name: 'Headphones', category: 'electronics', price: 1500, quantity: 40 }
];
let nextId = 4;

const find = (req) => products.find((p) => p.id === Number(req.params.id));
const notFound = (res, id) => res.status(404).json({ error: `Product with ID ${id} not found` });

function validate(body = {}) {
  const { name, category, price, quantity } = body;
  if (typeof name !== 'string' || !name.trim()) return 'name is required';
  if (typeof category !== 'string' || !category.trim()) return 'category is required';
  if (typeof price !== 'number' || price < 0) return 'price must be a number (0 or more)';
  if (!Number.isInteger(quantity) || quantity < 0) return 'quantity must be a whole number (0 or more)';
  return null;
}

app.get('/products', (req, res) => res.json(products));

app.get('/products/category/:category', (req, res) => {
  const list = products.filter((p) => p.category.toLowerCase() === req.params.category.toLowerCase());
  if (!list.length) return res.status(404).json({ error: `Category '${req.params.category}' not found` });
  res.json(list);
});

app.get('/products/:id', (req, res) => {
  const product = find(req);
  if (!product) return notFound(res, req.params.id);
  res.json(product);
});

app.post('/products', (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  const { name, category, price, quantity } = req.body;
  const product = { id: nextId++, name, category, price, quantity };
  products.push(product);
  res.status(201).json(product);
});

app.put('/products/:id', (req, res) => {
  const product = find(req);
  if (!product) return notFound(res, req.params.id);
  const updated = { ...product, ...req.body, id: product.id };
  const error = validate(updated);
  if (error) return res.status(400).json({ error });
  const { name, category, price, quantity } = updated;
  Object.assign(product, { name, category, price, quantity });
  res.json(product);
});

app.delete('/products/:id', (req, res) => {
  const product = find(req);
  if (!product) return notFound(res, req.params.id);
  products = products.filter((p) => p !== product);
  res.json({ message: 'Product deleted', product });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
