const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    fullName:{
        type:String
    },

    email:{
        type:String
    },
    phone:{
        type:String
    },

    password:{
        type:String
    },
     role: {
      type: String,
      enum: ["admin", "executive", "user"],
      default: "user",
    },
  
})

const User = mongoose.model("User",userSchema)

module.exports = User