const express = require('express');
const router = express.Router();

// Trỏ đúng tới cái file controller chứa 4 hàm của bạn lúc nãy
const productCtrl = require('../controllers/product.controller');

// 1. Tuyến đường lấy tất cả sản phẩm (Khớp với /api/products/all)
router.get('/all', productCtrl.getAllProducts);

// 2. Tuyến đường lấy chi tiết 1 sản phẩm (Khớp với /api/products/detail/:id)
// ĐÂY CHÍNH LÀ CÁI CHÌA KHÓA ĐỂ SỬA LỖI "ĐANG TẢI..." ĐÓ!
router.get('/detail/:id', productCtrl.getProductDetail);

// 3. Tuyến đường lọc sản phẩm theo danh mục (Khớp với /api/products/category/:categoryId)
router.get('/category/:categoryId', productCtrl.getProductsByCategory);

module.exports = router;