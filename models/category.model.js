// models/Category.js
const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // tên hiển thị: "Chính trị"
  slug: { type: String, required: true, unique: true }, // slug: "chinh-tri"
  description: { type: String },                        // mô tả ngắn (tùy chọn)
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Category", categorySchema, "category");
