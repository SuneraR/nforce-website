const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    productimage:{type:String, required:true},
    description: { type: String, required: true},
    festures: { type: String, required: true},
    price: { type: Number, required: true},
    productqr: { type: String, required: true },
  });

module.exports=mongoose.model('Product',ProductSchema);