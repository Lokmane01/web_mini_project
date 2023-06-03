var express = require('express');
const jwt = require('jsonwebtoken');
const chatController = require('../controllers/chatController');
const { key } = require('../controllers/authController');
var router = express.Router();

router.use((req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ success:false ,msg:1});
  }
  const token = req.headers.authorization;

  try {
    jwt.verify(token, key);
    next();
  } catch (error) {
    return res.status(401).json({ success:false });
  }
})


router.post('/', chatController.create);
router.get('/', chatController.get);

module.exports = router;
