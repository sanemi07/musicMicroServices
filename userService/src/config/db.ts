import mongoose from "mongoose";
export const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL as string,{
            dbName:"userService"

        });
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}