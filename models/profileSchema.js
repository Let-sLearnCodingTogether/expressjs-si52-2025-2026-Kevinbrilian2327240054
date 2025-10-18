import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
    {
        displayName: {
            type: String,
            requiered: [true, "Display name wajib di isi"],
            unique: true,
            trim: true
        },
        profilePicture: {
            type: String,
            required: [true, "Masukkan Foto Anda"],
            unique: true,
            trim: true
        },
        bio: {
            type: String,
            minLength : [10, "minimal 10 karakter"],
            maxLength : [150, "maksimal 150 karakter"],
            requiered : [true, "Profile picture wajib di isi"],
            trim : true        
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

const ProfileModel = mongoose.Model("Profile", profileSchema)

export default ProfileModel