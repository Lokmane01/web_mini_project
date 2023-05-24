const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema(
    {
        userName: {
            type: String,
            required: [true]
        }, 
        password: {
            type: String,
            required: [true]
        }
    },
    {
        versionKey:false, 
        methods: {
            async countSimilar(){
                return await  mongoose.model('user').count({
                    $and:[
                        {
                            _id:{$ne:this._id}
                        },
                        {
                            userName:this.userName
                        }
                    ]
                });
            }
            
        }
    }
);
const user = mongoose.model('user',userSchema);
module.exports = user;