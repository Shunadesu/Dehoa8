# Đề Kiểm Tra Hóa Học 8 - Ứng Dụng Web

Ứng dụng web để làm bài kiểm tra Hóa học 8 với tính năng:
- ⏱️ Đếm ngược thời gian làm bài
- 📝 Hiển thị đề thi trắc nghiệm và tự luận
- ✅ Tự động chấm điểm phần trắc nghiệm
- 📊 Hiển thị kết quả chi tiết

## Công nghệ sử dụng

- **React 18** - Thư viện UI
- **Vite** - Build tool nhanh
- **Tailwind CSS** - Framework CSS utility-first

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy ứng dụng ở chế độ development:
```bash
npm run dev
```

3. Build cho production:
```bash
npm run build
```

4. Preview build:
```bash
npm run preview
```

## Cấu trúc dự án

```
├── src/
│   ├── components/
│   │   ├── Timer.jsx          # Component đếm ngược thời gian
│   │   ├── CauHoiTracNghiem.jsx  # Component câu hỏi trắc nghiệm
│   │   ├── CauHoiTuLuan.jsx   # Component câu hỏi tự luận
│   │   ├── DeThi.jsx          # Component hiển thị đề thi
│   │   └── KetQua.jsx         # Component hiển thị kết quả
│   ├── data/
│   │   └── deThi.js           # Dữ liệu đề thi
│   ├── App.jsx                # Component chính
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Tính năng

### 1. Màn hình bắt đầu
- Hiển thị thông tin đề thi
- Nút bắt đầu làm bài

### 2. Làm bài
- Timer đếm ngược thời gian
- Hiển thị tiến độ làm bài
- Câu hỏi trắc nghiệm với 4 lựa chọn
- Câu hỏi tự luận với textarea
- Nút nộp bài

### 3. Kết quả
- Tổng điểm đạt được
- Xếp loại (Xuất sắc, Giỏi, Khá, Trung bình, Yếu)
- Chi tiết từng câu trả lời
- Điểm số từng phần
- Nút làm lại

## Thêm đề thi mới

Để thêm đề thi mới, chỉnh sửa file `src/data/deThi.js` hoặc tạo file mới và import vào `App.jsx`.

## Tùy chỉnh

- **Thời gian làm bài**: Thay đổi `thoiGian` trong object `deThi`
- **Số câu hỏi**: Thêm/bớt câu hỏi trong `phanI.cauHoi` và `phanII.cauHoi`
- **Điểm số**: Thay đổi `diem` trong từng câu hỏi
- **Styling**: Sử dụng Tailwind CSS classes trong các component

## License

MIT

