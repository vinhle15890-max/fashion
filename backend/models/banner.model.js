const mongoose = require('mongoose');
module.exports = mongoose.model('Banner', new mongoose.Schema({
    image: { type: String, required: true }
}));