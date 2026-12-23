const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
 name: {
    type:String,default:""
 },
 lastname: {
    type:String,default:""
 },
username: {type: String, required: true},
email: {type: String, required: true, unique: true},
password: { type: String, required: true},
role: {type: String, enum: ['admin', 'user'], default: 'user'},

});

const adminModel= mongoose.model('Admin', AdminSchema);
module.exports=adminModel