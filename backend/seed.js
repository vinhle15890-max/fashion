const mongoose = require('mongoose');
// Import tất cả các model để nạp dữ liệu một lần
const Product = require('./models/product.model');
const Article = require('./models/article.model');
const Feedback = require('./models/feedback.model');
const Brand = require('./models/brand.model');
const Banner = require('./models/banner.model');

mongoose.connect('mongodb://127.0.0.1:27017/fashion_elite')
    .then(() => console.log('✅ Đã kết nối MongoDB để nạp dữ liệu...'))
    .catch(err => console.error('❌ Lỗi kết nối:', err));

const seedDB = async () => {
    try {
        // 1. NẠP DỮ LIỆU BANNER (Trang chủ cần ít nhất 1 cái)
        await Banner.deleteMany({});
        await Banner.insertMany([
            { image: "https://intphcm.com/data/upload/banner-thoi-trang-nam.jpg" }
        ]);

        // 2. NẠP DỮ LIỆU THƯƠNG HIỆU (Brands)
        await Brand.deleteMany({});
        await Brand.insertMany([
            { name: "Gucci", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Gucci_Logo.svg/2560px-Gucci_Logo.svg.png" },
            { name: "Adidas", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/1200px-Adidas_Logo.svg.png" },
            { name: "Nike", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png" },
            { name: "Zara", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Zara_Logo.svg/2560px-Zara_Logo.svg.png" }
        ]);

        // 3. NẠP DỮ LIỆU SẢN PHẨM (Bắt đầu từ ID 29)
        // Lưu ý: Mình không dùng deleteMany cho Product nếu bạn muốn giữ lại 28 sp cũ
        const fakeProducts = [
            // Nhóm SIÊU GIẢM GIÁ (Sale > 50% - Sẽ hiện lên đầu mục Sale)
            { id: 29, name: "Áo sơ mi lụa cao cấp", price: 1000000, sale: 80, stock: 10, image: "img/p1.jpg", categoryId: 1, sold: 10 },
            { id: 30, name: "Quần âu Hàn Quốc", price: 800000, sale: 60, stock: 15, image: "img/p2.jpg", categoryId: 1, sold: 25 },
            
            // Nhóm BÁN CHẠY (Số lượng 'sold' cao - Sẽ hiện lên đầu mục Hot)
            { id: 31, name: "Giày Sneaker Limited", price: 3000000, sale: 5, stock: 5, image: "img/p3.jpg", categoryId: 3, sold: 999 },
            { id: 32, name: "Túi xách nữ thời thượng", price: 2000000, sale: 10, stock: 20, image: "img/p4.jpg", categoryId: 3, sold: 500 },
            
            // Nhóm SẢN PHẨM MỚI (Hiện ở mục New)
            { id: 33, name: "Áo khoác dạ mùa đông", price: 1500000, sale: 0, stock: 50, image: "img/p5.jpg", categoryId: 1, sold: 5 }
        ];
        await Product.insertMany(fakeProducts);

        // 4. NẠP DỮ LIỆU BÀI VIẾT (Articles)
        await Article.deleteMany({});
        await Article.insertMany([
            { title: "Xu hướng thời trang 2026", desc: "Khám phá những mẫu thiết kế dẫn đầu xu hướng năm nay.", image: "https://Lh3.googleusercontent.com/proxy/..." },
            { title: "Cách phối đồ cho nam giới", desc: "Bí quyết để trở nên lịch lãm và cuốn hút hơn.", image: "https://lavender.edu.vn/wp-content/uploads/..." }
        ]);

        // 5. NẠP DỮ LIỆU PHẢN HỒI (Feedbacks)
        await Feedback.deleteMany({});
        await Feedback.insertMany([
            { name: "Lê Văn Vinh", avatar: "https://i.pravatar.cc/150?u=vinh", content: "Sản phẩm chất lượng tuyệt vời, giao hàng cực nhanh!" },
            { name: "Nguyễn Thị Hoa", avatar: "https://i.pravatar.cc/150?u=hoa", content: "Vải mặc rất mát, đúng như mô tả trên web." }
        ]);

        console.log('🚀 ĐÃ NẠP FULL DỮ LIỆU ẢO THÀNH CÔNG!');
        process.exit();
    } catch (err) {
        console.error('❌ Lỗi nạp dữ liệu:', err);
        process.exit(1);
    }
};

seedDB();