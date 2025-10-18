import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            requiered: [true, "Masukkan Judul"],
            unique: true,
            trim: true
        },
        icon: {
            type: String,
            required: [true, "Masukkan Icon"],
            unique: true,
            trim: true
        },
        url: {
            type: String,
            required: [true, "Masukkan Url"],
            unique: true,
            trim: true    
        },
        User: {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true
            
        }
    },
    {
        timestamps: true
    }
)

const LinkModel = mongoose.Model("Link", LinkSchema)

export default LinkModel