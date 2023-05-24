var jwt = require('jsonwebtoken');
const key = 'uNI5bdyjhHZmkN1nBJxLVAlEg20aIFI9D+dGmV7Pqdyc/7HLJJzhuCZM/Z2JlkTo';
exports.login = async function(req,res,next){
    res.json({token:jwt.sign({'id':1,user:'lokman'},key)})
}

exports.register = async function(req,res,next){
}