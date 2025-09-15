const express = require('express');
const RegisterController = require('../Controller/Authcontroller');
const router = express.Router();

router.post('/register',RegisterController);


module.exports = router;