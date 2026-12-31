const router = require('express').Router();
const mongoose = require('mongoose');
const Student = require('../models/Student');

router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid ID' });
  next();
});

const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (err) {
    const status = err.name === 'ValidationError' || err.name === 'CastError' ? 400 : 500;
    res.status(status).json({ error: err.message });
  }
};

router.post('/', handle(async (req, res) => {
  res.status(201).json(await Student.create(req.body));
}));

router.get('/', handle(async (req, res) => {
  res.json(await Student.find());
}));

router.put('/:id', handle(async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
}));

router.delete('/:id', handle(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json({ message: 'Student deleted' });
}));

module.exports = router;
