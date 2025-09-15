const { urlencoded } = require('express');
const mongoose = require('mongoose');

const myblog = new mongoose.Schema({
    title: { type: String, required: true },
   image: {
    data: Buffer,
    contentType: String
  },
    content: { type: String, required: true },
   
}, { timestamps: true });

module.exports = mongoose.model('Blog', myblog);
