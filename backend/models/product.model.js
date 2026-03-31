const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true }, // ID tự gắn, bắt buộc và không được trùng
    name: { type: String, required: true },             // Tên sản phẩm
    price: { type: Number, required: true },            // Giá gốc
    sale: { type: Number, default: 0 },                 // % Giảm giá (Mặc định là 0 nếu không nhập)
    stock: { type: Number, default: 0 },                // Số lượng tồn kho
    image: { type: String, required: true },            // Link ảnh
    categoryId: { type: Number, required: true },       // ID của danh mục (Nam, Nữ, Phụ kiện...)
    sold: { type: Number, default: 0 }                  // Số lượng đã bán (Dùng để lọc Hàng Hot)
}, { 
    timestamps: true,       // QUAN TRỌNG: Tự động sinh ra 2 cột 'createdAt' (Ngày nhập) và 'updatedAt'
    collection: 'products'  // Bắt buộc trỏ đúng vào bảng 'products' trong MongoDB
});

module.exports = mongoose.model('Product', productSchema);