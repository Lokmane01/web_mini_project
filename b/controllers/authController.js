const jwt = require('jsonwebtoken');
const bcrypt = require("bcrypt");
const User = require('../models/user');
const key = 'uNI5bdyjhHZmkN1nBJxLVAlEg20aIFI9D+dGmV7Pqdyc/7HLJJzhuCZM/Z2JlkTo';
exports.key = key;
exports.login = async function(req,res,next){
    let user = await User.findOne({
        user_name:req.body.user_name
    })
    if(user){
        if(bcrypt.compareSync(req.body.password,user.password))
            return res.json({success:true,token:jwt.sign({'id':user._id,user_name:user.user_name},key)});
    }
    return res.json({success:false});
}

exports.register = async function(req,res,next){
    let user = new User(req.body);
    try{
        e = user.validateSync();
        if(e){
            return res.json({success:false});
        }
    }catch{
    }
    n = await user.countSimilar();
    if(n == 0){
        user.password = bcrypt.hashSync(user.password,10);
        await user.save();
        return res.json({success:true});
    }else
        return res.json({success:false});
}
exports.getUserId = function(token){
    return parseJwt(token).id;
}
function parseJwt (token) {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
}