const mongoose = require('mongoose');
module.exports = mongoose.model('Article', new mongoose.Schema({
    title: { type: String }, desc: { type: String }, image: { type: String }
}));