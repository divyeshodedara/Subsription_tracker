import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true,"username is required"],
        trim : true,
        minLength : 5,
        maxLength : 20,
    },
    email : {
        type : String,
        trim : true,
        required : true,
        unique : true,
        lowercase : true,
    },
    password : {
        type : String,
        required : true,
        minLength: 6
    }
},{ timestamps : true })

export const User = mongoose.model("User", userSchema);