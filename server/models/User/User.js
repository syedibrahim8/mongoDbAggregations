import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        require:true,
        trim:true
    },
    email:{
        type:String,
        require:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        require:true,
        trim:true
    },
    phone:{
        type:String,
        require:true,
        trim:true
    },
    age:{
        type:Number,
        require:true,
        minlength:[18,"Atleast 18"],
        maxlength:[50,"Maximum 50"]
    },
    gender:{
        type:String,
        enum:["male","female","others"],
        require:true,
        trim:true
    },
    address:{
        type:String,
        require:true,
        trim:true
    },
    isActive:{
        type:Boolean,
        default:true
    },
    isVerified:{
        email:{
            type:Boolean,
            default:false
        },
        phone:{
            type:Boolean,
            default:false
        }
    },
    verifyToken:{
        emailToken:{
            type:String,
            default:null
        },
        phoneToken:{
            type:String,
            default:null
        }
    }
},{
    timestamps:true
})

const userModel = mongoose.model("users",userSchema)

export default userModel