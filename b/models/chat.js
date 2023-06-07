const mongoose = require('mongoose');
const { Schema } = mongoose;

const chatSchema = new Schema(
    {
        users: [{ type :Schema.Types.ObjectId, ref: 'user',required:[true] }], 
        last_message: {type: String},
        last_message_date: {type: Date},
    },
    {
        versionKey:false, 
        methods: {
            async countSimilar(){
                return await  mongoose.model('chat').count({
                    $and:[
                        {
                            _id:{$ne:this._id}
                        },
                        {
                            users:this.users.at(0)
                        },
                        {
                            users:this.users.at(1)
                        }
                    ]
                });
            }
            
        }
    }
);
const chat = mongoose.model('chat',chatSchema);
module.exports = chat;