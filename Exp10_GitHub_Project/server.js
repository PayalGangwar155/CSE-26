const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use('/students', require('./routes/students'));

const PORT = process.env.PORT || 3000;
const URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

mongoose
  .connect(URI)
  .then(() => app.listen(PORT, () => console.log(`API: http://localhost:${PORT}/students`)))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
