const mongoose = require('mongoose');
const { Schema } = mongoose;

const messageSchema = new Schema(
    {
        chat: { type :Schema.Types.ObjectId, ref: 'chat', required:true}, 
        user: { type :Schema.Types.ObjectId, ref: 'user', required:true}, 
        message: {type: String, required:true},
        date: {type: Date, required:true},
    },
    {
        versionKey:false, 
    }
);
const message = mongoose.model('message',messageSchema);
module.exports = message;