// controllers/newsController.js
const News = require("../../models/new.model");
const Category = require("../../models/category.model");
const { calculateTimeAgo, getArticleDescription } = require("../../helper/home")

// [GET] /
module.exports.index = async (req, res) => {
    try {
        const categories = await Category.find();
        const featured = await News.findOne({
            deleted: false
        }).sort({ views: -1 }); // bài nổi bật
        const news = await News.find({
            deleted: false
        }).sort({ publishedAt: -1 }); // các tin khác 

        res.render("client/pages/news/index.pug", {
            pageTitle: "Trang tin tức VNnews - Báo tiếng Việt nhiều người xem nhất",
            description: "Welcome to our home page!",
            categories,
            featured,
            news
        });
    } catch (err) {
        console.error("Error fetching products:", err);
        res.status(500).send("Internal Server Error");
    }
}

// [GET] /:slug
module.exports.detail = async (req, res) => {
    try {
        const { slug } = req.params;

        // Tìm bài viết theo slug và populate category
        const article = await News.findOne({ slug }).populate('category');

        if (!article) {
            return res.status(404).render("client/pages/404", {
                pageTitle: "Không tìm thấy bài viết",
                description: "Bài viết bạn đang tìm kiếm không tồn tại."
            });
        }

        // Tăng lượt xem
        await News.findByIdAndUpdate(article._id, { $inc: { views: 1 } });

        // Lấy các bài viết liên quan (cùng category, trừ bài hiện tại)
        const relatedArticles = await News.find({
            category: article.category._id,
            _id: { $ne: article._id }
        }).limit(3).sort({ publishedAt: -1 });

        // Lấy tin nổi bật cho sidebar
        const trendingNews = await News.find()
            .sort({ views: -1 })
            .limit(5)
            .select('title views publishedAt slug')
            .lean(); // Thêm .lean() để có plain object

        // Thêm timeAgo cho trending news
        const trendingNewsWithTimeAgo = trendingNews.map(news => ({
            ...news,
            timeAgo: calculateTimeAgo(news.publishedAt)
        }));

        // Tính thời gian đăng
        const timeAgo = calculateTimeAgo(article.publishedAt);

        // Process comments để thêm timeAgo nếu có
        let processedComments = [];
        if (article.comments && article.comments.length > 0) {
            processedComments = article.comments.map(comment => ({
                ...comment,
                timeAgo: comment.timeAgo || calculateTimeAgo(comment.createdAt || article.publishedAt)
            }));
        }

        res.render("client/pages/news/detail", {
            pageTitle: article.title,
            description: getArticleDescription(article.content),
            article: {
                ...article.toObject(),
                timeAgo,
                comments: processedComments
            },
            relatedArticles,
            trendingNews: trendingNewsWithTimeAgo,
            categoryName: article.category.name
        });
    } catch (err) {
        console.error("Error fetching article:", err);
        res.status(500).send("Internal Server Error");
    }
}

