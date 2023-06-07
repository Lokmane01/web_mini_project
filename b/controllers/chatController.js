const Chat = require("../models/chat");
const mongoose = require('mongoose');
const { getUserId } = require("./authController");
const User = require("../models/user");
const { sendUp } = require("../socket");

exports.create = async function(req,res,next){
    let chat = new Chat();
    let id = getUserId(req.headers.authorization);
    if(!mongoose.Types.ObjectId.isValid(req.body.user))
        return res.json({success:false});
    if(req.body.user==id)
        return res.json({success:false});
    chat.users.push(id);
    chat.users.push(req.body.user);
    
    console.log(chat)
    try{
        e = chat.validateSync();
        if(e){
            return res.json({success:false});
        }
    }catch{
    }
    data = {};
    data.user_id = req.body.user;
    let user = await User.findById(data.user_id);
    data.user_name = user.user_name;

    n = await chat.countSimilar();
    console.log(n)
    if(n==0){
        await chat.save();
        data._id = chat._id;
        
        sendUp();
        data.image = user.image;
        if(!user.image)
            data.image="1.jpg";
        return res.json({success:true,data:data,isNew:true});
    }
    
    return res.json({success:true,data:data,isNew:false});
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

        data[i].image = user.image;
        if(!user.image)
            data[i].image="1.jpg";
            console.log(data.image)
    }
    return res.json({success:true,data:data});
}