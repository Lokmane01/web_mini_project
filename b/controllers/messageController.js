const message = require("../models/message");
const mongoose = require('mongoose');
const { getUserId } = require("./authController");


exports.create = async function(req,res,next){
    let msg = new message();
    msg.chat = req.body.chat;
    msg.user = getUserId(req.headers.authorization);
    msg.date = Date.now();
    msg.message = req.body.message;
    try{
        e = user.validateSync();
        if(e || req.body.user!=getUserId(req.headers.authorization)){
            return res.json({success:false});
        }
    }catch{
    }
    await msg.save();
    return res.json({success:true});
}
exports.get = async function(req,res,next){
    let messages = await message.find({chat:req.body.chat});
    return res.json({success:true,data:messages});
}