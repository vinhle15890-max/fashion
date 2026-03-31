const mongoose = require('mongoose');
module.exports = mongoose.model('Feedback', new mongoose.Schema({
    name: { type: String }, avatar: { type: String }, content: { type: String }
}));