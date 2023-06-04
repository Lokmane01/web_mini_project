const user = require("../models/user");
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