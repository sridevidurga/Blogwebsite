const express = require('express');
const LoginController= require('../Controller/Login controller');
const router = express.Router();

router.post('/myUser', LoginController);


module.exports = router;    