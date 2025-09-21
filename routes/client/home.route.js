const express = require('express');
const router = express.Router();

const controller = require('../../controllers/client/home.controller');

router.get('/', controller.index);
router.get('/detail/:slug', controller.detail);

router.get("/news", (req, res) => {
    try {
        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 5;

        let allNews = [];
        for (let i = 1; i <= 1000000; i++) {
            allNews.push({
                id: i,
                title: `Bài viết số ${i}`,
                slug: `bai-viet-so-${i}`,
                content: [
                    {
                        type: "paragraph",
                        text: `Đây là nội dung demo cho bài viết số ${i}.`
                    }
                ],
                thumbnail: `https://picsum.photos/seed/${i}/300/200`,
                publishedAt: new Date()
            });

        }

        let start = (page - 1) * limit;
        let end = start + limit;
        let news = allNews.slice(start, end);

        if (!news.length) return res.send("");

        res.render("client/partials/news-items", { news });
    } catch (err) {
        console.error("Render error:", err);
        res.status(500).send("Internal Server Error");
    }
});


module.exports = router;
