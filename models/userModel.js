const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        default: "user",
        enum: ["admin", "user", "vendor"],
    },
    profile: {
        type: String,
        default: "https://iconarchive.com/download/i107272/Flat-UI-Icons/User-Interface/user.ico",
    }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);