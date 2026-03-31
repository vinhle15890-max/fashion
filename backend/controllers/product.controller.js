const Product = require('../models/product.model');
const Brand = require('../models/brand.model');
const Banner = require('../models/banner.model');
const Article = require('../models/article.model');
const Feedback = require('../models/feedback.model');

// ==========================================
// 1. API TRANG CHỦ (Gồm đầy đủ 7 section)
// ==========================================
exports.getHomeData = async (req, res) => {
    try {
        const [new_products, sale_products, best_sellers, brands, banners, articles, feedbacks] = await Promise.all([
            // Sản phẩm mới: Sắp xếp theo ID giảm dần
            Product.find().sort({ _id: -1 }).limit(8),
            
            // SIÊU GIẢM GIÁ: Lấy sale > 0 và Sắp xếp % giảm giá CAO NHẤT lên đầu
            Product.find({ sale: { $gt: 0 } }).sort({ sale: -1 }).limit(8), 
            
            // BÁN CHẠY NHẤT: Sắp xếp theo số lượng bán 'sold' CAO NHẤT lên đầu
            Product.find().sort({ sold: -1 }).limit(4),
            
            Brand.find(), 
            Banner.find(), 
            Article.find(), 
            Feedback.find()
        ]);
        
        res.status(200).json({ 
            success: true, 
            data: { banners, brands, new_products, sale_products, best_sellers, articles, feedbacks } 
        });
    } catch (error) { 
        res.status(500).json({ success: false, message: error.message }); 
    }
};

// 2. API CHI TIẾT SẢN PHẨM
exports.getProductDetail = async (req, res) => {
    try {
        const product = await Product.findOne({ id: parseInt(req.params.id) });
        res.status(200).json(product);
    } catch (error) { res.status(500).json({ message: error.message }); }
};

// 3. API TẤT CẢ SẢN PHẨM
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json({ success: true, data: products });
    } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

// 4. API LỌC THEO DANH MỤC
exports.getProductsByCategory = async (req, res) => {
    try {
        const products = await Product.find({ categoryId: parseInt(req.params.categoryId) });
        res.status(200).json({ success: true, data: products });
    } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};