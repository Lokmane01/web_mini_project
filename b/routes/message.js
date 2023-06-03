var express = require('express');
const jwt = require('jsonwebtoken');
const messageController = require('../controllers/messageController');
const { key } = require('../controllers/authController');
var router = express.Router();

router.use((req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ success:false });
  }
  const token = req.headers.authorization;

  try {
    jwt.verify(token, key);
    next();
  } catch (error) {
    return res.status(401).json({ success:false });
  }
})


router.post('/', messageController.create);
router.get('/:chat', messageController.get);

module.exports = router;
