const mongoose = require('mongoose');
const Student = require('../models/Student');

const notFound = (res) => res.status(404).json({ error: 'Student not found' });

exports.wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

exports.checkId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid student ID' });
  next();
};

exports.create = async (req, res) => res.status(201).json(await Student.create(req.body));

exports.getAll = async (req, res) => {
  const filter = {};
  if (req.query.minAge !== undefined) {
    const minAge = Number(req.query.minAge);
    if (Number.isNaN(minAge)) return res.status(400).json({ error: 'minAge must be a number' });
    filter.age = { $gte: minAge };
  }
  res.json(await Student.find(filter));
};

exports.getOne = async (req, res) => {
  const student = await Student.findById(req.params.id);
  return student ? res.json(student) : notFound(res);
};

exports.update = async (req, res) => {
  const { _id, ...changes } = req.body || {};
  const student = await Student.findByIdAndUpdate(req.params.id, { $set: changes }, { new: true, runValidators: true });
  return student ? res.json(student) : notFound(res);
};

exports.remove = async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  return student ? res.json({ message: 'Student deleted', student }) : notFound(res);
};
