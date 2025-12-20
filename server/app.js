import express from "express";
import dotenv from "dotenv";
import "./utils/dbConnect.js";
import userModel from "./models/User/User.js";

dotenv.config();

const port = process.env.PORT
const app = express();
app.use(express.json())

app.get("/user/get-verified", async (req,res)=>{
    try {
        let result = await userModel.aggregate([
            {
                $match:{
                    $and:[
                        {isActive:true},
                        {"isVerified.email":true},
                        {"isVerified.phone":true}
                    ]
                }
            },{
                $sort:{fullName:1}
            },{
                $limit:5
            },{
                $project:{
                    _id:0,
                    fullName:1,
                    email:1
                }
            }
        ])
        res.status(200).json({user:result})
    } catch (error) {
        res.status(500).json({msg:error})
        console.log(error);
    }
})


app.listen(port,()=>console.log(`Server is running at http://localhost:${port}`))