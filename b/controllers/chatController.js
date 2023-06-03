const Chat = require("../models/chat");
const mongoose = require('mongoose');
const { getUserId } = require("./authController");
const User = require("../models/user");

exports.create = async function(req,res,next){
    let chat = new Chat();
    if(!mongoose.Types.ObjectId.isValid(req.body.user))
        return res.json({success:false});
    chat.users.push(req.body.user);
    chat.users.push(getUserId(req.headers.authorization));
    try{
        e = chat.validateSync();
        if(e){
            return res.json({success:false});
        }
    }catch{
    }
    await chat.save();
    return res.json({success:true});
}

exports.get = async function(req,res,next){
    let id = getUserId(req.headers.authorization);
    let chats = await Chat.find({users:id});
    let data = [];
    for(let i in chats){
        let j = chats[i].users.findIndex(item=>{return item==id});
        chats[i].users.splice(j,1);
        data[i] = {};
        data[i]._id = chats[i]._id;
        data[i].user_id = chats[i].users[0];
        data[i].last_message = chats[i].last_message;
        data[i].last_message_date = chats[i].last_message_date;
        let user = await User.findById(data[i].user_id);
        data[i].user_name = user.user_name;
    }
    return res.json({success:true,data:data});
}