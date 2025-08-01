const mongoose = require('mongoose');
require('colors');
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully".white.bgRed);
    } catch (error) {
        console.error("MongoDB connection failed:".red, error.message);
        process.exit(1);
    }
}

module.exports = connectDB;