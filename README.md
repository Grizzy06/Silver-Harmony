# Silver Harmony

Website song ngữ Anh – Việt cho câu lạc bộ cộng đồng Silver Harmony tại Hà Nội.

## Chạy trong VS Code trên Windows

Dùng Node.js 20.19+ trong dòng 20 hoặc Node.js 22.12 trở lên. Mở terminal PowerShell trong thư mục dự án và chạy:

```powershell
npm.cmd ci
npm.cmd run dev
```

Mở [http://localhost:3000/](http://localhost:3000/).

## Tạo ứng dụng Android (APK)

Cài Android Studio cùng Android SDK. Dự án đã được cấu hình với Capacitor; đồng bộ mã web và mở dự án Android bằng:

```powershell
npm.cmd run android:sync
npm.cmd run android:open
```

Trong Android Studio, chọn **Build → Generate Signed Bundle / APK → APK** để tạo APK đã ký. Android Studio hiển thị vị trí tệp sau khi hoàn tất (thường là `android/app/build/outputs/apk/release/app-release.apk`). Hãy lưu an toàn keystore đã dùng ký ứng dụng; cần keystore đó để phát hành bản cập nhật sau này.

Ứng dụng vẫn cần Internet cho dữ liệu thời tiết và biểu mẫu trực tuyến.

## Kiểm tra trước khi đưa lên Git

```powershell
npm.cmd run lint
npm.cmd run build
```

Vite tạo bản build trong thư mục `dist/`. Website sử dụng Open-Meteo để lấy dữ liệu thời tiết trực tiếp từ trình duyệt.

## Gửi biểu mẫu ghé thăm qua email

1. Tạo biểu mẫu trong [Formspree](https://formspree.io/) và đặt email nhận trong mục **Target Email**.
2. Sao chép endpoint dạng `https://formspree.io/f/...` ở mục **Integration**. Sao chép `.env.example` thành `.env.local` rồi điền endpoint vào `VITE_INQUIRY_FORM_URL`.
3. Khởi động lại Vite. Nếu triển khai bản build, đặt biến này trên dịch vụ hosting trước khi chạy `npm.cmd run build`.

Khi đã cài endpoint, người dùng có thể xem lại họ tên, số điện thoại và nội dung quan tâm rồi bấm **Gửi yêu cầu**. Formspree chuyển yêu cầu đến email đã thiết lập. Khi endpoint để trống, biểu mẫu hướng dẫn người dùng gọi câu lạc bộ. [Hướng dẫn thiết lập Formspree](https://help.formspree.io/articles/building-your-form/building-an-html-form)
