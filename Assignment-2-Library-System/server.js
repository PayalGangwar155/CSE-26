const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let books = [
  { id: 1, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', year: 1999, available: true },
  { id: 2, title: 'The Guide', author: 'R.K. Narayan', year: 1958, available: false }
];
let nextId = 3;

function clean(body = {}) {
  const title = String(body.title || '').trim();
  const author = String(body.author || '').trim();
  const year = Number(body.year);
  if (!title || !author || !Number.isInteger(year) || year < 1) return null;
  return { title, author, year, available: body.available !== false };
}

app.get('/books', (req, res) => res.json(books));

app.post('/books', (req, res) => {
  const data = clean(req.body);
  if (!data) return res.status(400).json({ error: 'Title, author and a valid year are required' });
  const book = { id: nextId++, ...data };
  books.push(book);
  res.status(201).json(book);
});

app.put('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  const data = clean(req.body);
  if (!data) return res.status(400).json({ error: 'Title, author and a valid year are required' });
  Object.assign(book, data);
  res.json(book);
});

app.delete('/books/:id', (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  res.json(books.splice(index, 1)[0]);
});

app.listen(PORT, () => console.log(`Library running at http://localhost:${PORT}`));
