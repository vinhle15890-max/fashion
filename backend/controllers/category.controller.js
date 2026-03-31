const Category = require('../models/category.model');

// GET - Lấy tất cả danh mục
exports.getAll = async (req, res) => {
    try { res.status(200).json(await Category.find()); } 
    catch (err) { res.status(500).json(err); }
};

// POST - Tạo danh mục mới
exports.create = async (req, res) => {
    try { res.status(201).json(await Category.create(req.body)); } 
    catch (err) { res.status(500).json(err); }
};

// PUT - Cập nhật danh mục
exports.update = async (req, res) => {
    try { 
        // Bọc parseInt ở đây để ép kiểu chuỗi "1" thành số 1
        const updatedCategory = await Category.findOneAndUpdate(
            { id: parseInt(req.params.id) }, 
            req.body, 
            { new: true }
        );
        res.status(200).json(updatedCategory); 
    } 
    catch (err) { res.status(500).json(err); }
};