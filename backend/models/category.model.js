const mongoose = require('mongoose');
module.exports = mongoose.model('Category', new mongoose.Schema({
    id: { type: Number, required: true },
    name: { type: String, required: true }
}));