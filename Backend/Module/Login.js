const { urlencoded } = require('express');
const mongoose = require('mongoose');

const myUser = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
   
}, { timestamps: true });

module.exports = mongoose.model('Login', myUser);
