// models/Article.js
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    author: { type: String, required: true },
    avatar: { type: String },
    timeAgo: { type: String },
    text: { type: String, required: true }
});

const newsSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    thumbnail: { type: String },
    caption: { type: String },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    publishedAt: { type: Date, default: Date.now },
    tags: [String],
    views: { type: Number, default: 0 },
    content: { type: mongoose.Schema.Types.Mixed, default: { blocks: [] } }, // lưu JSON từ Editor.js
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
        required: true
    },
    deleted: {
        type: Boolean,
        default: false
    },
    comments: [commentSchema]
});

module.exports = mongoose.model("News", newsSchema, 'news');
