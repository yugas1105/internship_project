import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function connectToDatabase() {
    try {
        let connection = await mongoose.connect(process.env.DB_URL);
        console.log("DB CONNECTED", connection.connection.name);
    } catch (error) {
        console.error("DB connection failed:", error.message);
        process.exit(1);
    };
}

export {connectToDatabase};