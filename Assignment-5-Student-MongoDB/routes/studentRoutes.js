const router = require('express').Router();
const c = require('../controllers/studentController');

router.route('/').post(c.wrap(c.create)).get(c.wrap(c.getAll));
router.route('/:id').all(c.checkId).get(c.wrap(c.getOne)).put(c.wrap(c.update)).delete(c.wrap(c.remove));

module.exports = router;
