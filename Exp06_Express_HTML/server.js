const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

function servePage(file) {
  return (req, res) => {
    fs.readFile(path.join(__dirname, 'views', file), 'utf8', (err, html) => {
      if (err) return res.status(500).send('Error loading page');
      res.type('html').send(html);
    });
  };
}

app.get('/', servePage('index.html'));
app.get('/about', servePage('about.html'));
app.get('/contact', servePage('contact.html'));

app.listen(3000, () => console.log('http://localhost:3000'));
