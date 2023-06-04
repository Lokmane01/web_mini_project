const user = require("../models/user");
const { sendUp } = require("../socket");
const { getUserId } = require("./authController");

exports.search = async function(req,res,next){
    let id = getUserId(req.headers.authorization);
    let users = await user.find({
        user_name:{ $regex: '^'+req.params.user_name,$options:'i'},
        _id:{$ne:id}
    },
        {password:0})
    return res.json({success:true,data:users});
}



exports.update = async function(req,res,next){
    let id = getUserId(req.headers.authorization);
    let u = await user.findById(id);
    if(u){
        u.user_name = req.body.user_name;
        if(req.file)
            u.image= req.file.filename;
        await u.save();
        sendUp();
        return res.json({success:true});
    }
    return res.json({success:false});
}