var express = require('express');
const jwt = require('jsonwebtoken');

var path = require('path');
const { key } = require('../controllers/authController');
const { search, update } = require('../controllers/userController');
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

const multer  = require('multer');
let storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.join(__dirname, '../public/images'))
    },
    filename: function (req, file, cb) {
      let extArray = file.mimetype.split("/");
      let extension = extArray[extArray.length - 1];
      cb(null, file.fieldname + '-' + Date.now()+ '.' +extension)
    }
  })
const upload = multer({ storage: storage })

router.put('/', upload.single('image'),update);

module.exports = router;
