# Azota Giám Sát — Mobile Simulator (PWA)

Ứng dụng mobile web (PWA) mô phỏng chế độ giám sát thi trực tuyến giống Azota. Chạy trực tiếp trên trình duyệt điện thoại hoặc máy tính, không cần cài đặt nặng.

## Tính năng chính

- **Màn hình thí sinh**: Nhập họ tên, lớp, SBD, chọn đề thi mẫu (Tin học & Tư duy / Tiếng Anh THPT), tùy chỉnh ngưỡng vi phạm và bật/tắt từng chế độ giám sát.
- **Giám sát thời gian thực**:
  - Phát hiện chuyển tab, thu nhỏ app (`visibilitychange`, `window.blur`).
  - Phát hiện thoát chế độ toàn màn hình (`fullscreenchange`).
  - Chặn và ghi log `copy`, `cut`, `paste`, chuột phải.
  - Camera giám sát (dùng `getUserMedia` thật; tự chuyển sang camera mô phỏng nếu thiết bị không có camera/không cấp quyền).
  - Tự động thu bài khi vượt quá số lần vi phạm hoặc hết thời gian.
- **Test nhanh vi phạm**: Thanh giả lập ngay trong màn hình thi giúp test rời màn hình, thoát fullscreen, copy/paste, mất khuôn mặt chỉ với 1 chạm.
- **Báo cáo & Màn hình Giáo viên**: Chấm điểm tự động, xem chi tiết đáp án, timeline nhật ký giám sát và danh sách thí sinh lọc theo trạng thái (lưu lịch sử trên `localStorage`).

## Cách chạy

### Cách 1: Mở trực tiếp
Mở file `index.html` bằng trình duyệt (khuyến nghị Chrome/Safari trên mobile hoặc DevTools chế độ mobile).

### Cách 2: Chạy server nội bộ
```bash
npm run dev
# hoặc
python3 -m http.server 3000
```

## Triển khai miễn phí lên GitHub Pages
1. Vào **Settings** → **Pages** trên repo GitHub.
2. Ở mục **Source**, chọn nhánh `main` và thư mục `/ (root)`.
3. Lưu lại và mở đường dẫn GitHub Pages trên điện thoại (có thể bấm **Thêm vào màn hình chính** như app thật).
