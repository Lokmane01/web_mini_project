var express = require('express');
const { login, register } = require('../controllers/authController');
var router = express.Router();

/* GET home page. */
router.post('/login', login);
router.post('/register', register);

module.exports = router;
