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
    }
);
const chat = mongoose.model('chat',chatSchema);
module.exports = chat;