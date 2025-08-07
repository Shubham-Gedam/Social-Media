const mongoose = require('mongoose')


const postSchema = new mongoose.Schema({
    Image: String, // url aaygi img ki
    caption: String,  //genrate the caption by ai
    user:{
        type:mongoose.Schema.Types.ObjectId, ref:"users"
    }
})

const postModel = mongoose.model("post", postSchema)

module.exports = postModel;