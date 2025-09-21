const News = require("../../models/new.model");
const Category = require("../../models/category.model");


// Helper: convert HTML <-> content JSON
function convertHtmlToContent(html) {
    return [{ type: "paragraph", text: html }];
}

function convertContentToHtml(content) {
    return content.map(item => {
        if (item.type === "paragraph") return `<p>${item.text}</p>`;
        if (item.type === "heading") return `<h2>${item.text}</h2>`;
        if (item.type === "quote") return `<blockquote>${item.text}</blockquote>`;
        if (item.type === "image") return `<img src="${item.url}" alt="${item.caption}" />`;
        return "";
    }).join("");
}

// [GET] /admin/news
module.exports.index = async (req, res) => {
    try {
        const news = await News.find({
            deleted:false
        }).sort({ publishedAt: -1 });
        res.render("admin/pages/news/index", { pageTitle: "Trang tin tức", news });
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
};

// [GET] /admin/news/create
module.exports.create = async (req, res) => {
    try {
        const categories = await Category.find({}).lean();
        res.render("admin/pages/news/create", { categories });
    } catch (error) {
        console.error(error);
        res.redirect("/admin/news");
    }
};

// [POST] /admin/news
module.exports.store = async (req, res) => {
    try {
        if (req.body.content) {
            req.body.content = convertHtmlToContent(req.body.content);
        }
        const news = new News(req.body);
        await news.save();
        res.redirect("/admin/news");
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
};

// [GET] /admin/news/edit/:id
module.exports.edit = async (req, res) => {
    try {
        const categories = await Category.find({}).lean();

        const news = await News.findById(req.params.id);
        if (!news) return res.status(404).send("News not found");

        const newsForEdit = { ...news.toObject() };
        if (newsForEdit.content) {
            newsForEdit.contentHtml = convertContentToHtml(newsForEdit.content);
        }

        console.log(news);
        

        res.render("admin/pages/news/edit", {
            pageTitle: "Chỉnh sửa tin tức",
            news: newsForEdit,
            categories
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
};

// [PUT] /admin/news/edit/:id
module.exports.update = async (req, res) => {
    try {
        if (req.body.content) {
            req.body.content = convertHtmlToContent(req.body.content);
        }
        await News.updateOne({ _id: req.params.id }, req.body);
        res.redirect("/admin/news");
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
};

// [DELETE] /admin/news/delete/:id
module.exports.delete = async (req, res) => {
    try {
        await News.updateOne(
            { _id: req.params.id },
            { $set: { deleted: true } }
        );
        res.redirect("/admin/news");
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
};


// GET /api/news?page=1&limit=10
module.exports.getNews = async (req, res) => {
    try {
        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;
        let skip = (page - 1) * limit;

        let news = await News.find({ deleted: false })
            .sort({ publishedAt: -1 })
            .skip(skip)
            .limit(limit);

        res.json(news);
    } catch (err) {
        res.status(500).json({ error: "Internal Server Error" });
    }
};
