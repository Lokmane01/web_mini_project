const message = require("../models/message");
const mongoose = require('mongoose');
const { getUserId } = require("./authController");
const Chat = require("../models/chat");
const { send } = require("../socket");


exports.create = async function(req,res,next){
    let msg = new message();
    let chat = await Chat.findById(req.body.chat);
    msg.chat = req.body.chat;
    msg.user = getUserId(req.headers.authorization);
    msg.date = Date.now()+60*60*1000;
    msg.message = req.body.message;
    try{
        e = user.validateSync();
        if(e || req.body.user!=getUserId(req.headers.authorization)){
            return res.json({success:false});
        }
    }catch{
    }
    await msg.save();
    chat.last_message = msg.message;
    chat.last_message_date = msg.date;
    await chat.save();
    let j = chat.users.findIndex(function(item){return item.toString()==msg.user});
    send(chat.users[1-j].toString(),JSON.stringify(msg));
    return res.json({success:true,data:msg});
}
exports.get = async function(req,res,next){
    let messages = await message.find({chat:req.params.chat});
    return res.json({success:true,data:messages});
}