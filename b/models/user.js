const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema(
    {
        user_name: {
            type: String,
            required: [true]
        }, 
        password: {
            type: String,
            required: [true]
        },
        image:{
            type: String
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
                            user_name:this.user_name
                        }
                    ]
                });
            }
            
        }
    }
);

userSchema.index({name: 'text', 'user_name': 'text'});
const user = mongoose.model('user',userSchema);
module.exports = user;