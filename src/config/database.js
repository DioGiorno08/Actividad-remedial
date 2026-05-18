import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
        // CORREGIDO: Ahora lee 'DB_URI' igual que tu archivo .env
        const uri = process.env.DB_URI || "mongodb://127.0.0.1:27017/siman_db"; 
        
        await mongoose.connect(uri);
        console.log(" DB is connected successfully");
    } catch (error) {
        console.error(" Database connection error:", error);
        process.exit(1);
    }
};

export default connectDB;