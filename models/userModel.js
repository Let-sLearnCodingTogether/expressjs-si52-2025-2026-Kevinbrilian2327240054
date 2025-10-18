import mongoose from "mongoose";

const Userschema = new mongoose.Schema(
    {
        username : {
            type : String,
            requiered : [true, "User name wajib di isi"],
            unique : true,
            trim : true 
        },
        email : {
            type : String,
            required : [true, "Email wajib di isi"],
            unique : true,
            trim : true
        },
        password : {
            type : String,
            required : [true, "Password wajib di isi"]
        }
    },
    {
        timestamps : true
    }   
)   

const UserModel = mongoose.model("User", Userschema)

export default UserModel