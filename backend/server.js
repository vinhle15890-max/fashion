const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const app = express();
const port = 3000;

app.use(cors()); 
app.use(express.json());

// Map đường dẫn ảnh: http://localhost:3000/assets/img/ten-anh.jpg
app.use('/assets/img', express.static(path.join(__dirname, 'images/img')));


connectDB();

// Các route chính
app.use('/api', require('./routes/home.routes')); // Endpoint: /api/products
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/home', require('./routes/home.routes'));
app.listen(port, () => {
    console.log(`🔥 Server đang chạy tại: http://localhost:${port}`);
});