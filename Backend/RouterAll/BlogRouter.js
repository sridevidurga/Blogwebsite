const express = require('express');
const multer = require('multer');
const {BlogController,getAllBlogs}= require('../Controller/Blogcontrer');
const router = express.Router();

// router.post('/myblog',BlogController);
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/myblog', upload.single('image'), BlogController);
router.get('/myblog', getAllBlogs);
module.exports = router;    