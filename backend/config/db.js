const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Kết nối thẳng vào database fashion_elite
        await mongoose.connect('mongodb://127.0.0.1:27017/fashion_elite');
        console.log('✅ Đã kết nối thành công với MongoDB (fashion_elite)!');
    } catch (err) {
        console.error('❌ Lỗi kết nối Database:', err);
        process.exit(1);
    }
};

module.exports = connectDB;