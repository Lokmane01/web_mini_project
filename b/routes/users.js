var express = require('express');
const jwt = require('jsonwebtoken');
const { key } = require('../controllers/authController');
const { search } = require('../controllers/userController');
var router = express.Router();

router.use((req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: "Not Authorized" });
  }
  const token = req.headers.authorization;

  try {
    jwt.verify(token, key);
    next();
  } catch (error) {
    return res.status(401).json({ error: "Not Authorized" });
  }
})

router.get('/search/:user_name', search);

module.exports = router;
