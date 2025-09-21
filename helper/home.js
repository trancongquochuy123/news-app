// Helper function để tính thời gian đăng
function calculateTimeAgo(publishedDate) {
    const now = new Date();
    const diffInSeconds = Math.floor((now - publishedDate) / 1000);

    if (diffInSeconds < 60) {
        return `${diffInSeconds} giây trước`;
    } else if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes} phút trước`;
    } else if (diffInSeconds < 86400) {
        const hours = Math.floor(diffInSeconds / 3600);
        return `${hours} giờ trước`;
    } else {
        const days = Math.floor(diffInSeconds / 86400);
        return `${days} ngày trước`;
    }
}

// Helper function để lấy description từ content
function getArticleDescription(content) {
    if (!content || content.length === 0) return "";

    const firstParagraph = content.find(item => item.type === "paragraph");
    if (firstParagraph) {
        return firstParagraph.text.substring(0, 160) + "...";
    }
    return "";
}

module.exports = {
  calculateTimeAgo,
  getArticleDescription
};