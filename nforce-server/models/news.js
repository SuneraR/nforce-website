const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subTitle: { type: String, required: true },
    date: { type: String, required: true},
    time: { type: String, required: true},
    venue: { type: String, required: true},
    message: { type: String, required: true},
    image:{type:String, required:true},
  });

module.exports=mongoose.model('News',newsSchema);