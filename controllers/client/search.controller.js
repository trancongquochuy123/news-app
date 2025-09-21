const News = require("../../models/new.model");

// [GET] /search?q=...
module.exports.searchNews = async (req, res) => {
    try {
        const q = req.query.q?.trim() || "";
        let results = [];
        
        if (q) {
            // Tìm kiếm trong title, caption và content
            results = await News.find({
                $or: [
                    { title: { $regex: q, $options: "i" } },
                    { caption: { $regex: q, $options: "i" } },
                    { content: { $regex: q, $options: "i" } }
                ],
                status: "active" // Chỉ lấy tin đã được duyệt
            })
            .select('title caption slug createdAt') // Chỉ lấy field cần thiết
            .sort({ createdAt: -1 }) // Sắp xếp theo thời gian mới nhất
            .limit(20) // Giới hạn kết quả
            .lean();
        }
        
        res.render("client/pages/news/search", {
            pageTitle: q ? `Tìm kiếm: ${q}` : 'Tìm kiếm tin tức',
            q,
            results,
        });
    } catch (error) {
        console.error("Search error:", error);
        res.status(500).render("client/pages/errors/500", {
            pageTitle: "Lỗi server",
            message: "Có lỗi xảy ra khi tìm kiếm."
        });
    }
};