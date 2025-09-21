const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // cần hash khi lưu
  role: { 
    type: String, 
    enum: ["admin", "reader"], 
    default: "reader" 
  }
});

module.exports = mongoose.model("User", userSchema, 'users');
