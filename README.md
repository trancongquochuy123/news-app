# News App

Ứng dụng tin tức đơn giản hỗ trợ đăng tin, chỉnh sửa, xóa tin, tìm kiếm và duyệt tin tức.  
Ứng dụng hỗ trợ hiển thị nhiều dữ liệu với cơ chế **infinite scroll**, cho phép tải tin tức dần dần khi người dùng cuộn trang.  
Hệ thống được thiết kế để phục vụ **nhiều người dùng đồng thời** mà vẫn đảm bảo tốc độ và trải nghiệm mượt mà.

---

## 📂 Cấu trúc dự án

```
news-app/
│   .env
│   .gitignore
│   index.js
│   package-lock.json
│   package.json
│   README.md
│   struct.txt
│   structure.txt
│
├── config/         # Cấu hình hệ thống (database, cloudinary, system)
├── controllers/    # Xử lý logic cho admin và client
├── data/           # Seed dữ liệu bằng Faker
├── helper/         # Các hàm hỗ trợ
├── models/         # Mongoose models (category, news, user)
├── public/         # Static files (css, js, images, uploads)
├── routes/         # Định tuyến cho admin và client
├── uploads/        # Lưu file upload
└── views/          # Giao diện admin và client (Pug templates)
```

---

## ⚙️ Cài đặt & Chạy ứng dụng

1. Clone project  
   ```bash
   git clone <repository_url>
   cd news-app
   ```

2. Cài đặt dependencies  
   ```bash
   npm install
   ```

3. Tạo file `.env` với cấu hình cần thiết (MongoDB, Cloudinary, PORT, ...)

   ```
   MONGO_URI=mongodb://localhost:27017/news-app
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   PORT=3000
   ```


4. Seed dữ liệu bằng Faker  
   ```bash
   node data/seed.js
   ```

5. Chạy server  
   ```bash
   npm start
   # hoặc
   nodemon index.js
   ```

6. Truy cập ứng dụng tại: [http://localhost:3000](http://localhost:3000)

---

## 🚀 Tính năng chính

- Đăng tin, sửa tin, xóa tin  
- Tìm kiếm tin tức  
- Infinite scroll khi duyệt tin  
- Seed dữ liệu bằng Faker  
- Quản lý tin tức và danh mục  
- Giao diện admin và client riêng biệt  

---

## 🛠 Công nghệ sử dụng
- **Node.js + Express** - Backend framework
- **MongoDB + Mongoose** - Cơ sở dữ liệu
- **Pug** - Template engine
- **Cloudinary** - Quản lý ảnh
- **TinyMCE** - Trình soạn thảo nội dung cho admin
- **Bootstrap / CSS custom** - Giao diện

---