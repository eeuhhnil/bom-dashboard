# BOM Dashboard - Work Hub System

Dashboard quản trị hệ thống BOM (Bill of Materials) được xây dựng bằng React TypeScript.

## 🚀 Khởi chạy nhanh

### Cách 1: Sử dụng script tự động
```bash
./start.sh
```

### Cách 2: Chạy thủ công
```bash
# Cài đặt dependencies
npm install

# Khởi động ứng dụng (sẽ chạy trên port 3001)
npm start
```

## 📦 Build cho Production

```bash
# Build ứng dụng
npm run build

# Serve static files (cần cài đặt serve)
npx serve -s build -l 3001
```

## 🔧 Cấu hình

### Environment Variables
- `PORT=3001` - Port chạy ứng dụng
- `REACT_APP_API_URL=http://localhost:3000` - URL của backend API
- `GENERATE_SOURCEMAP=false` - Tắt sourcemap cho production

### Yêu cầu hệ thống
- Node.js >= 16.x
- npm >= 8.x

## 📁 Cấu trúc dự án

```
src/
├── components/
│   ├── Login.tsx           # Component đăng nhập
│   └── SimpleDashboard.tsx # Component dashboard chính
├── services/
│   └── api.ts             # API service và authentication
├── types/
│   └── dashboard.ts       # TypeScript types
├── App.tsx                # Component chính
├── index.tsx             # Entry point
├── App.css               # Styles cho App
└── index.css             # Global styles
```

## 🔐 Authentication

Ứng dụng yêu cầu đăng nhập với role `bom` để truy cập dashboard.

## 🌐 Deploy lên Server

### 1. Build ứng dụng
```bash
npm run build
```

### 2. Upload thư mục `build` lên server

### 3. Cấu hình web server (Nginx example)
```nginx
server {
    listen 3001;
    server_name your-domain.com;
    
    location / {
        root /path/to/build;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

### 4. Hoặc sử dụng PM2 với serve
```bash
# Cài đặt PM2 và serve
npm install -g pm2 serve

# Chạy với PM2
pm2 serve build 3001 --name "bom-dashboard"
```

## 🐛 Troubleshooting

### Lỗi port đã được sử dụng
```bash
# Tìm process đang sử dụng port 3001
lsof -ti:3001

# Kill process
kill -9 <PID>
```

### Lỗi CORS khi kết nối API
Đảm bảo backend API đã cấu hình CORS cho domain frontend.

## 📝 Ghi chú

- Ứng dụng đã được tối ưu hóa cho production
- Đã xóa các dependencies và files không cần thiết
- Sourcemap đã được tắt để giảm kích thước build
- Chỉ giữ lại các component cần thiết cho dashboard BOM
