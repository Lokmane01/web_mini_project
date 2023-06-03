var express = require('express');
const jwt = require('jsonwebtoken');
const { key } = require('../controllers/authController');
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


router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;
