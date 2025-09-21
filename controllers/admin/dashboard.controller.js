// controllers/newsController.js
const News = require("../../models/new.model");
const Category = require("../../models/category.model");

// [GET] admin/dashboard
module.exports.dashboard = async (req, res) => {

    const news = await News.find({
        deleted: false
    }).sort({ publishedAt: -1 });
    const returnedCount = news.length; // <= 5

    res.render("admin/pages/dashboard/index.pug", {
        pageTitle: "Dashboard",
        description: "Welcome to the admin dashboard!",
        news,
        totalNews: returnedCount,
    });
}