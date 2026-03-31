const mongoose = require('mongoose');
module.exports = mongoose.model('Brand', new mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String, required: true }
}));