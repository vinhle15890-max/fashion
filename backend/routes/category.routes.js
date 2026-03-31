const express = require('express');
const router = express.Router();
const catCtrl = require('../controllers/category.controller');

router.get('/', catCtrl.getAll);
router.post('/', catCtrl.create);
router.put('/:id', catCtrl.update);

module.exports = router;