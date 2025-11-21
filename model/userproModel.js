const mongoose = require("mongoose")
const productSchema = new mongoose.Schema({
proId:{
type:String,
required:true,
},

proName:{
type:String,
required:true
},

proCategory:{
type:String,
required:true
},

proPrice:{
type:Number,
required:true
},

proStock:{
type:Number,
required:true
},

})

const products = mongoose.model('products',productSchema)
module.exports = products