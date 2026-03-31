const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');

// Khi ai đó gọi vào link này, lấy hàm getHomeData ra tiếp khách
router.get('/', productController.getHomeData);

module.exports = router;