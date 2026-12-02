# Đồng Bộ Đường Gạch Chân Thanh Điều Hướng (Active Nav & Scroll-Spy)

Khắc phục lỗi đường gạch chân dưới thanh điều hướng bị cố định ở mục **Home** khi chuyển sang các khu vực khác trên trang chủ. Hệ thống sẽ theo dõi chính xác mục đang xem khi người dùng bấm chọn hoặc cuộn trang, kết hợp hiệu ứng trượt mượt sang mục tương ứng và hiển thị trạng thái đang chọn trên cả menu di động.

## Quyết Định Đã Chốt & Xác Nhận

> [!IMPORTANT]
> Các tùy chọn dưới đây tổng hợp từ lựa chọn của bạn (lựa chọn mặc định được đề xuất) trước khi tiến hành chỉnh sửa mã nguồn. Vui lòng kiểm tra và xác nhận để bắt đầu triển khai.

- **Cách cập nhật mục đang chọn (Đã xác nhận):** Tự động cập nhật đường gạch chân ngay khi bấm vào mục trên thanh điều hướng **và** tự động đồng bộ theo vị trí khi người dùng cuộn trang (Scroll-Spy).
- **Hiệu ứng chuyển động & Menu di động (Mặc định đề xuất):** Đường gạch chân trượt mượt mà giữa các mục trên thanh menu desktop (sử dụng hiệu ứng bố cục chia sẻ) và hiển thị nổi bật mục đang hoạt động trong ngăn kéo menu trên di động.

---

## 1. Tổng Quan & Giá Trị Mang Lại

- **Vấn đề hiện tại:** Thanh điều hướng chỉ kiểm tra người dùng đang ở trang chủ hay trang phụ (*Log Book* / *Blog*). Vì 4 mục đầu tiên đều cuộn tới các khu vực nằm trên trang chủ, đường gạch chân luôn đứng yên ở mục **Home** dù trang đã cuộn xuống đúng khu vực.
- **Trải nghiệm sau khi nâng cấp:** Khi người dùng bấm vào bất kỳ mục nào (*Home*, *Activities & Calendar*, *Safety & Standards*, *Door-to-Door*, *Log Book & Blog*) hoặc tự cuộn trang qua từng phần, đường gạch chân sẽ lập tức di chuyển chính xác sang mục tương ứng.
- **Đối tượng hưởng lợi:** Khách truy cập và người lớn tuổi sử dụng trang web dễ dàng nhận biết mình đang ở phần nội dung nào mà không bị nhầm lẫn.

---

## 2. Trải Nghiệm Người Dùng & Thiết Kế Trực Quan

- **Luồng tương tác chính:**
  1. **Khi bấm mục menu:** Đường gạch chân trượt ngay lập tức sang mục vừa bấm, đồng thời trang cuộn mượt tới khu vực tương ứng mà không bị nhấp nháy qua các mục nằm giữa.
  2. **Khi cuộn trang tự nhiên:** Khi người dùng cuộn qua từng phần (*Hero* → *Activities & Calendar* → *Safety & Standards* → *Door-to-Door* → *Log Book & Blog*), đường gạch chân tự động trượt theo vùng nội dung đang chiếm ưu thế trên màn hình.
  3. **Khi mở trang riêng (*Log Book* / *Blog*):** Mục **Log Book & Blog** tự động được đánh dấu đang hoạt động.
  4. **Khi mở menu trên di động:** Mục đang xem được tô nền cát ấm cùng điểm nhấn màu vàng đồng và thuộc tính hỗ trợ đọc màn hình (`aria-current`).
- **Hệ màu & thẩm mỹ đồng bộ:**
  - Khi thanh điều hướng nằm trên ảnh nền Hero tối: chữ trắng ngà (`#F6F1E7`), đường gạch chân vàng cát (`#E2C799`).
  - Khi cuộn xuống nền sáng: chữ nâu espresso (`#583A21`), đường gạch chân vàng đồng (`#C58E2B`).
  - Giữ nguyên phông chữ, độ dày đường kẻ và tỷ lệ thanh lịch sẵn có, đồng thời tôn trọng tùy chọn giảm chuyển động (`prefers-reduced-motion`) của thiết bị.

---

## 3. Quyết Định Sản Phẩm & Đánh Đổi

- **Quyết định 1: Khóa tạm Scroll-Spy trong lúc cuộn tự động khi bấm menu**
  - *Giải pháp chọn:* Khi bấm một mục trên menu, cập nhật mục đang chọn ngay lập tức và tạm bỏ qua sự kiện cập nhật do cuộn trong khoảng ~750ms cho đến khi trang dừng ở khu vực đích.
  - *Lý do:* Tránh hiện tượng đường gạch chân chạy nhảy lộn xộn qua các mục trung gian trong lúc trang đang cuộn mượt từ trên xuống dưới.
  - *Phương án đã cân nhắc:* Chỉ cập nhật khi cuộn xong — bị loại vì tạo cảm giác phản hồi chậm sau khi người dùng vừa bấm.
- **Quyết định 2: Gom nhóm các khu vực liên quan vào đúng 5 mục điều hướng**
  - *Giải pháp chọn:* Khu vực **Activities** và **Weather Calendar** cùng ánh xạ về mục *Activities & Calendar*; khu vực **Log Book Preview** và **Blog Preview** (cũng như hai trang chi tiết riêng) cùng ánh xạ về mục *Log Book & Blog*.
  - *Lý do:* Đảm bảo khi người dùng cuộn xuyên suốt trang chủ sẽ không bao giờ bị mất trạng thái hoặc nhảy ngược về *Home* ở các phần chuyển tiếp.

---

## 4. Kiến Trúc Kỹ Thuật & Luồng Trạng Thái

### Sơ Đồ Kiến Trúc & Luồng Dữ Liệu

```text
┌────────────────────────────────────────────────────────────────────┐
│                     Ứng Dụng Chính (App State)                     │
│  • activeView: 'home' | 'logbook' | 'blog'                         │
│  • activeNavKey: 'home' | 'activities' | 'safety' | 'transport'    │
│                  | 'logbook'                                       │
│  • Khóa tạm Scroll-Spy khi người dùng vừa bấm chuyển mục           │
└───────────────┬────────────────────────────────────┬───────────────┘
                │                                    │
    (1) Bấm mục menu                     (2) Cuộn trang tự nhiên
                │                                    │
                ▼                                    ▼
┌──────────────────────────────┐     ┌───────────────────────────────┐
│     Thanh Điều Hướng         │     │  Bộ Theo Dõi Vị Trí Cuộn      │
│  • Desktop: Gạch chân trượt  │     │  (Scroll-Spy trên trang chủ)  │
│    mượt giữa 5 mục           │◄────│  • Đọc vị trí thực tế của các │
│  • Mobile: Nổi bật mục đang  │     │    khu vực theo mốc dưới      │
│    chọn trong ngăn kéo menu  │     │    thanh tiêu đề cố định      │
└──────────────────────────────┘     └───────────────────────────────┘
```

### Ánh Xạ Khu Vực & Chuyển Đổi Trạng Thái

- **Bản đồ ánh xạ khu vực trên trang chủ:**
  - Vùng mở đầu (Hero) → `home` (*Home*)
  - Vùng hoạt động & Lịch thời tiết → `activities` (*Activities & Calendar*)
  - Vùng tiêu chuẩn an toàn → `safety` (*Safety & Standards*)
  - Vùng đưa đón tận nơi → `transport` (*Door-to-Door*)
  - Vùng nhật ký & bài viết (và chế độ xem đầy đủ) → `logbook` (*Log Book & Blog*)
- **Xử lý tương tác đầy đủ:**
  - **Bấm logo hoặc nút Home:** Đặt `activeNavKey = 'home'`, cuộn mượt về đầu trang.
  - **Bấm các mục trên thanh menu / chân trang:** Cập nhật ngay `activeNavKey`, đặt khóa tạm Scroll-Spy và cuộn mượt tới khu vực đích (hoặc chuyển view nếu đang ở trang *Log Book* / *Blog*).
  - **Cuộn bằng tay:** Tính toán theo vị trí cuộn kết hợp chiều cao thanh điều hướng cố định (và xử lý trường hợp cuộn chạm đáy trang) để chọn chính xác mục đang hiển thị mà không gây giật lag.
