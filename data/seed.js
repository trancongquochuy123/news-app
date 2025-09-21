require("dotenv").config({ path: __dirname + "/../.env" });
const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");
const News = require("../models/new.model");
const Category = require("../models/category.model");

const MONGO_URI = process.env.MONGO_URI;

// ==================== BASE DATA ==================== //
const baseNewsData = [
    {
        title: "Việt Nam đạt tăng trưởng GDP ấn tượng",
        slug: "viet-nam-dat-tang-truong-gdp-an-tuong",
        category: "68ce8254643279dbcb08b0c8", // Kinh doanh
        publishedAt: new Date("2024-09-17T08:30:00Z"),
        views: 12543,
        thumbnail:
            "https://images.unsplash.com/photo-1504711434969-e33886168f5c", // giữ nguyên
        caption:
            "Biểu đồ tăng trưởng GDP Việt Nam qua các quý năm 2024. Nguồn: Tổng cục Thống kê",
        content: [
            {
                type: "paragraph",
                text: "Theo báo cáo mới nhất từ Tổng cục Thống kê, GDP của Việt Nam trong quý III/2024 đã tăng trưởng 7.4% so với cùng kỳ năm trước...",
            },
            {
                type: "quote",
                text: '"Tốc độ tăng trưởng 7.4% của GDP trong quý III cho thấy nền kinh tế Việt Nam đang có sự phục hồi mạnh mẽ và bền vững..." - TS. Nguyễn Minh Phong',
            },
            { type: "heading", text: "Các yếu tố thúc đẩy tăng trưởng" },
            {
                type: "paragraph",
                text: "Sự tăng trưởng ấn tượng này được thúc đẩy bởi nhiều yếu tố then chốt...",
            },
            {
                type: "image",
                url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44",
                caption: "Container hàng xuất khẩu tại cảng Cát Lái, TP.HCM",
            },
        ],
        comments: [
            {
                author: "Trần Minh Khang",
                avatar:
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
                timeAgo: "2 giờ trước",
                text: "Thật tuyệt vời khi thấy nền kinh tế Việt Nam phát triển mạnh mẽ như vậy!",
            },
            {
                author: "Nguyễn Thị Lan",
                avatar:
                    "https://images.unsplash.com/photo-1494790108755-2616c613d9ec",
                timeAgo: "3 giờ trước",
                text: "Bài viết rất chi tiết và có tính thuyết phục cao. Cảm ơn tác giả.",
            },
        ],
        tags: [
            "GDP",
            "Kinh tế",
            "Tăng trưởng",
            "Xuất khẩu",
            "FDI",
            "Đầu tư",
            "Thống kê",
            "Phát triển",
        ],
        deleted: false,
    },
    {
        title: "Lễ hội âm nhạc quốc tế 2024 sôi động tại Hà Nội",
        slug: "le-hoi-am-nhac-quoc-te-2024",
        category: "68ce8254643279dbcb08b0c9", // Văn hóa
        publishedAt: new Date("2024-10-05T19:00:00Z"),
        views: 8421,
        thumbnail:
            "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
        caption:
            "Hàng nghìn khán giả tham dự lễ hội âm nhạc ngoài trời tại Hà Nội",
        content: [
            {
                type: "paragraph",
                text: "Lễ hội âm nhạc quốc tế 2024 đã thu hút sự tham gia của nhiều nghệ sĩ nổi tiếng trong và ngoài nước.",
            },
            {
                type: "image",
                url: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
                caption: "Không khí lễ hội âm nhạc tại sân vận động Mỹ Đình",
            },
        ],
        comments: [
            {
                author: "Hoàng Anh",
                avatar:
                    "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
                timeAgo: "1 ngày trước",
                text: "Không khí quá tuyệt, năm sau nhất định phải tham gia!",
            },
        ],
        tags: ["Âm nhạc", "Lễ hội", "Hà Nội", "Văn hóa"],
        deleted: false,
    },
    {
        title: "Đội tuyển Việt Nam giành chiến thắng kịch tính",
        slug: "doi-tuyen-viet-nam-gianh-chien-thang-kich-tinh",
        category: "68ce8254643279dbcb08b0cb", // Thể thao
        publishedAt: new Date("2024-11-12T20:45:00Z"),
        views: 22354,
        thumbnail:
            "https://images.unsplash.com/photo-1517649763962-0c623066013b",
        caption: "Khoảnh khắc ăn mừng chiến thắng của đội tuyển Việt Nam",
        content: [
            {
                type: "paragraph",
                text: "Trong một trận đấu đầy cảm xúc, đội tuyển Việt Nam đã giành chiến thắng với tỉ số 3-2.",
            },
            {
                type: "image",
                url: "https://images.unsplash.com/photo-1517649763962-0c623066013b",
                caption: "Người hâm mộ vỡ òa sau bàn thắng quyết định",
            },
        ],
        comments: [
            {
                author: "Ngọc Mai",
                avatar:
                    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
                timeAgo: "30 phút trước",
                text: "Tuyệt vời! Việt Nam vô địch!",
            },
        ],
        tags: ["Bóng đá", "Đội tuyển Việt Nam", "Chiến thắng", "Thể thao"],
        deleted: false,
    },
    {
        title: "Startup Việt nhận đầu tư 10 triệu USD",
        slug: "startup-viet-nhan-dau-tu-10-trieu-usd",
        category: "68ce8254643279dbcb08b0cd", // Khởi nghiệp
        publishedAt: new Date("2024-12-01T09:00:00Z"),
        views: 6750,
        thumbnail:
            "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
        caption: "Các nhà sáng lập startup Việt tại buổi ký kết đầu tư",
        content: [
            {
                type: "paragraph",
                text: "Một startup trong lĩnh vực công nghệ giáo dục đã nhận được khoản đầu tư trị giá 10 triệu USD.",
            },
            {
                type: "quote",
                text: '"Khoản đầu tư này sẽ giúp startup mở rộng thị trường sang Đông Nam Á." - Nhà sáng lập',
            },
        ],
        comments: [],
        tags: ["Startup", "Đầu tư", "Khởi nghiệp", "Công nghệ"],
        deleted: false,
    },
];

// ==================== FAKE DATA ==================== //
function generateFakeNews(num = 50, categoryMap) {
    const fakeNews = [];
    const categoryNames = Object.keys(categoryMap);

    for (let i = 0; i < num; i++) {
        const randomCat = faker.helpers.arrayElement(categoryNames);
        const randNum = faker.number.int({ min: 1, max: 10000 });
        const randThumb = faker.number.int({ min: 1, max: 10000 });

        fakeNews.push({
            title: faker.lorem.sentence(6),
            slug: faker.helpers.slugify(faker.lorem.words(5)).toLowerCase(),
            category: randomCat,
            publishedAt: faker.date.past({ years: 1 }),
            views: faker.number.int({ min: 100, max: 50000 }),
            thumbnail: `https://picsum.photos/300/300?random=${randThumb}`, // 👈 random thumbnail
            caption: faker.lorem.sentence(10),
            content: [
                { type: "paragraph", text: faker.lorem.paragraph(3) },
                { type: "heading", text: faker.lorem.sentence(4) },
                {
                    type: "image",
                    url: `https://picsum.photos/600/400?random=${randNum}`,
                    caption: faker.lorem.sentence(6),
                },
                {
                    type: "list",
                    items: Array.from({ length: 3 }, () => faker.lorem.sentence()),
                },
                { type: "paragraph", text: faker.lorem.paragraph(2) },
            ],
            comments: [
                {
                    author: faker.person.fullName(),
                    avatar: faker.image.avatar(),
                    timeAgo: faker.helpers.arrayElement([
                        "5 phút trước",
                        "1 giờ trước",
                        "hôm qua",
                    ]),
                    text: faker.lorem.sentence(12),
                },
            ],
            tags: faker.lorem.words(5).split(" "),
            deleted: false,
        });
    }


    return fakeNews;
}

// ==================== SEED FUNCTION ==================== //
async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("✅ Kết nối MongoDB thành công");

        // Xóa dữ liệu cũ
        await Category.deleteMany({});
        await News.deleteMany({});
        console.log("🗑️ Đã xóa dữ liệu cũ");

        // Categories mẫu
        const categoriesData = [
            {
                _id: "68ce8254643279dbcb08b0c8",
                name: "Kinh doanh",
                slug: "kinh-doanh",
                description: "Tin tức tài chính, thị trường, doanh nghiệp và đầu tư.",
            },
            {
                _id: "68ce8254643279dbcb08b0c9",
                name: "Văn hóa",
                slug: "van-hoa",
                description: "Hoạt động văn hóa, nghệ thuật và đời sống xã hội.",
            },
            {
                _id: "68ce8254643279dbcb08b0cb",
                name: "Thể thao",
                slug: "the-thao",
                description: "Các sự kiện và thành tích thể thao trong và ngoài nước.",
            },
            {
                _id: "68ce8254643279dbcb08b0cd",
                name: "Khởi nghiệp",
                slug: "khoi-nghiep",
                description: "Câu chuyện khởi nghiệp, gọi vốn và đổi mới sáng tạo.",
            },
        ];
        const categories = await Category.insertMany(categoriesData);
        console.log("📂 Đã thêm categories");

        // Map Category Name => ObjectId
        const categoryMap = {};
        categories.forEach((cat) => {
            categoryMap[cat.name] = cat._id;
        });

        // News gốc + faker
        const newsWithCategory = [
            ...baseNewsData.map((n) => ({
                ...n,
                category: categoryMap[
                    Object.values(categoriesData).find((c) => c._id === n.category).name
                ],
            })),
            ...generateFakeNews(50, categoryMap).map((n) => ({
                ...n,
                category: categoryMap[n.category],
            })),
        ];

        await News.insertMany(newsWithCategory);
        console.log("📰 Đã thêm news");

        process.exit();
    } catch (err) {
        console.error("❌ Lỗi khi seed data:", err);
        process.exit(1);
    }
}

seed();
