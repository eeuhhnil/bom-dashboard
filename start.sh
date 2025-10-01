#!/bin/bash

echo "🚀 Khởi động BOM Dashboard..."

# Kiểm tra Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js chưa được cài đặt. Vui lòng cài đặt Node.js trước."
    exit 1
fi

# Kiểm tra npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm chưa được cài đặt. Vui lòng cài đặt npm trước."
    exit 1
fi

echo "📦 Cài đặt dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Cài đặt dependencies thất bại!"
    exit 1
fi

echo "🔧 Khởi động ứng dụng trên port 3001..."
npm start
