import mongoose from "mongoose";

// let DB_URL = "mongodb://localhost:27017/db-internship";
let DB_URL = "mongodb+srv://swatikamlakar2005_db_user:mNqKaAaA4nDxBdnq@prashikshandb.pg7yoma.mongodb.net/?appName=Prashikshandb";

async function connectToDatabase() {
    try {
        let connection = await mongoose.connect(DB_URL);
        console.log("DB CONNECTED", connection.connection.name);
    } catch (error) {
        console.error("DB connection failed:", error.message);
        process.exit(1);
    };
}

export {connectToDatabase};