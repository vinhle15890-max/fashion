// const Product = require('../models/product.model');

// exports.getHomeData = async (req, res) => {
//     try {
//         // Lấy 8 sản phẩm mới nhất (sắp xếp id giảm dần)
//         const newProducts = await Product.find().sort({ id: -1 }).limit(8);
        
//         // Lấy 8 sản phẩm đang có sale > 0
//         const saleProducts = await Product.find({ sale: { $gt: 0 } }).limit(8);

//         // Trả JSON về cho Angular hứng
//         res.status(200).json({
//             success: true,
//             data: {
//                 new_products: newProducts,
//                 sale_products: saleProducts
//             }
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };