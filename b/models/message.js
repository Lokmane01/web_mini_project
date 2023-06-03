const mongoose = require('mongoose');
const { Schema } = mongoose;

const messageSchema = new Schema(
    {
        chat: { type :Schema.Types.ObjectId, ref: 'chat' }, 
        user: { type :Schema.Types.ObjectId, ref: 'user' }, 
        message: {type: String},
        date: {type: Date},
    },
    {
        versionKey:false, 
    }
);
const message = mongoose.model('message',messageSchema);
module.exports = message;