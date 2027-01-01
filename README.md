# Việt Hoá Theme (HyperOS)

> **Công cụ Việt hoá giao diện, tuỳ biến chủ đề và tối ưu thông báo FCM chuyên sâu dành cho thiết bị Xiaomi / Redmi / POCO chạy HyperOS** — hỗ trợ hoạt động ổn định qua **Shizuku (không cần Root)** lẫn **Root**, hoàn toàn **không quảng cáo**.

[![Latest Release](https://img.shields.io/github/v/release/NgocNam2006/Theme_VH?label=Phiên%20bản%20mới%20nhất&color=00E5FF)](https://github.com/NgocNam2006/Theme_VH/releases/latest)

---

## Tổng quan

**Việt Hoá Theme** (do **Tsuka @ 2026** phát triển) giúp người dùng máy Xiaomi / Redmi / POCO nội địa Trung Quốc hoặc máy chạy HyperOS:
- Chuyển đổi giao diện hệ thống sang **Tiếng Việt đầy đủ**, siêu nhẹ, không gây giật lag hay tụt FPS khi chơi game.
- Giữ nguyên hiệu ứng kính mờ **SoftGlass** và tuỳ chỉnh **Nền Thiết bị của tôi** theo sở thích (PRO).
- **Fix trễ thông báo FCM trên HyperOS Stock** (chống đóng băng Google Play Services, bảo vệ kết nối FCM, quản lý từng ứng dụng thông báo) ngay trong app mà không cần cài thêm công cụ ngoài.
- Việt hoá tệp chủ đề `.mtz` / `.bak` cục bộ và tải trực tiếp từ **Kho Theme đã Việt hoá sẵn**.

Kho lưu trữ này (`NgocNam2006/Theme_VH`) là **kênh phát hành chính thức** cho:
- **Bản phát hành APK & cập nhật OTA tự động** trong ứng dụng ([Releases](https://github.com/NgocNam2006/Theme_VH/releases)).
- **Thư viện Theme đã Việt hoá sẵn** (cập nhật liên tục trong mục Theme).

---

## Tính năng nổi bật (v2.0-release)

### 1. Menu ngăn kéo bên trái & Tab Kết nối riêng
- **Menu bên trái (biểu tượng 3 gạch):** Gọn gàng, tối ưu không gian hiển thị với 5 mục chính (`Kết nối`, `Việt hoá`, `Fix thông báo`, `Theme`, `Cài đặt`) kèm nút **Đăng xuất / Đăng nhập** nhanh.
- **Tab Kết nối (`Shizuku / Root` + Quyền chạy nền):**
  - Tự động nhận diện **Shizuku / Shizuku-Next** (không cần Root) hoặc **Root** (`su`). Hỗ trợ gợi ý cài nhanh Shizuku / Shizuku-Next nếu máy chưa cài.
  - Kiểm tra & cấp trực tiếp 2 quyền chạy nền bắt buộc cho Fix thông báo: **Không hạn chế pin** (đồng bộ `MILLET_NO_RESTRICT_APP` + hộp thoại hệ thống) và **Tự động khởi chạy (HyperOS Autostart)**, kèm nút **Cấp nhanh cả 2**.
  - Hiển thị trực quan trạng thái mở khoá từng tab; khi chưa đủ quyền, tab `Việt hoá` và `Fix thông báo` vẫn xem được nhưng được làm mờ an toàn để tránh thao tác lỗi.

### 2. Tab Việt hoá (Thiết kế khoa học, tối ưu phần cứng)
- **Hệ thống & Ngôn ngữ (`STOCK`):**
  - **Ngôn ngữ hệ thống (`vi-VN`):** Đọc locale hiện tại, chuyển sang `vi-VN` hoặc khôi phục chỉ với 1 chạm.
  - **Chống Reset chủ đề:** Huỷ các tác vụ nền kiểm tra dùng thử / hoàn nguyên chủ đề, kèm kiểm tra bắt buộc **Khoá đa nhiệm Theme Store** để đảm bảo ổn định lâu dài.
- **Gói Việt hoá Mặc Định VN (Siêu nhẹ):**
  - Trích xuất & đóng gói chỉ phần tài nguyên Việt hoá thiết yếu (giảm dung lượng từ ~75 MB xuống < 1 MB, loại bỏ hoàn toàn tình trạng treo Cài đặt 5s hay tụt FPS game).
  - **Tách chế độ Việt hoá:** Chọn riêng **`☀ Light`**, **`☾ Night`** (giảm 50% tải CPU/RAM) hoặc **`☀☾ Cả 2`** (kèm cảnh báo tải phần cứng).
  - **Giữ SoftGlass thông báo:** Bảo toàn hiệu ứng kính mờ trung tâm điều khiển & thanh thông báo.
  - **Nền Thiết bị của tôi (`PRO`):** Tuỳ chọn ảnh nền riêng cho mục *Thiết bị của tôi* trong Cài đặt (hỗ trợ mọi định dạng `.png`, `.jpg`..., tự động căn chỉnh gọn nhẹ cho cả Sáng/Tối).
- Hỗ trợ 2 tab phụ **`STOCK`** / **`GLOBAL`** *(tab GLOBAL tạm khoá để bảo trì)*.

### 3. Tab Fix thông báo (HyperOS Stock FCM Fix)
Tích hợp đầy đủ cơ chế chống trễ thông báo FCM qua **Shizuku / Root** (chia 2 tab phụ **`Tổng quan`** và **`Ứng dụng`**):
- **Bảo vệ tự động:** Thống kê nhanh số app đang bật Aurogon / Tự gỡ dừng / Tự khởi chạy, chọn **Tần suất áp dụng định kỳ** (`Tắt`, `15 phút` → `24 giờ`) và nút **Áp dụng ngay**.
- **Bảo vệ Google Play Services (`com.google.android.gms`):**
  - Duy trì GMS trong `MILLET_NO_RESTRICT_APP` (giữ nguyên mọi app sẵn có) và tắt bộ giới hạn **Greezer GMS**.
  - Chọn **Tần suất kiểm tra** (`30s` / `60s` / `120s`, không tạo Wake Lock).
  - **Bảo vệ kết nối FCM (GMS CN):** Kiểm tra socket cổng `5228–5230` và tự gửi `GCM_RECONNECT` khi mất kết nối.
  - **Bảo vệ FCM ban đêm HyperOS 4 (Thử nghiệm):** Giữ GMS trong `com.miui.game.allowlist` cho khung giờ `23:00–07:59` mà vẫn giữ Deep Doze.
  - Hiển thị danh sách trực tiếp toàn bộ ứng dụng trong `MILLET_NO_RESTRICT_APP`.
- **Quản lý từng ứng dụng FCM (`Ứng dụng`):**
  - Tự động quét ứng dụng người dùng có đăng ký `c2dm.intent.RECEIVE`, phân nhóm **Đang bảo vệ** / **Ứng dụng khác**, hỗ trợ tìm kiếm nhanh.
  - Bảng cài đặt trượt dưới (**Bottom Sheet**) với 4 công tắc độc lập cho từng app: **Bảo vệ Aurogon FCM**, **Tự gỡ dừng (Auto unstop Android 16+)**, **Tự khởi chạy HyperOS (`Bật`/`Tắt`)**, và **Tối ưu pin AOSP (`Không hạn chế` / `Tối ưu` / `Hạn chế`)**.
- **Đa hồ sơ Android & Chẩn đoán:** Hỗ trợ cả hồ sơ chính (`User 0`) và Ứng dụng kép (`XSpace User 999`), xem **Lần kiểm tra gần nhất**, **Chi tiết kỹ thuật** và **Chẩn đoán FCM** (xem / sao chép / xoá log).

### 4. Kho Theme Việt hoá sẵn, Nhập `.mtz` / `.bak` & Bộ lọc Morph
- **Thư viện Theme (`PRO`):** Tải và áp dụng trực tiếp các chủ đề đã Việt hoá sẵn từ kho lưu trữ chính thức.
- **Nhập tệp cục bộ:** Hỗ trợ `.mtz`, `.bak`, `.zip` backup Xiaomi kèm **Bộ lọc Morph từng thành phần** (`Khoá`, `Trạng thái`, `Cài đặt`, `SystemUI`, `Home`, `Đồng hồ`, `Icons`) và bảo toàn cú pháp XML / MAML.

### 5. Giao diện Cyberpunk HUD, Cài đặt trực quan & Cập nhật OTA
- **Tab Cài đặt thiết kế mới:** Thẻ tài khoản gọn gàng, lưới 2 ô nhanh (**Gói PRO** mở Bottom Sheet nhập Key / nâng cấp Zalo & **Cập nhật OTA**), danh sách tuỳ chỉnh hệ thống có icon rõ ràng và nút **Đăng xuất**.
- **Cập nhật OTA trong app:** Tự động kiểm tra bản mới từ [GitHub Releases](https://github.com/NgocNam2006/Theme_VH/releases), giao diện bảng cập nhật Cyberpunk HUD, tải APK kèm tiến trình `%` và xác thực toàn vẹn `SHA-256`.

---

## Yêu cầu thiết bị & Cài đặt

1. **Thiết bị:** Điện thoại Xiaomi / Redmi / POCO chạy **HyperOS** (Android 13 trở lên).
2. **Quyền hệ thống:** Đã cài đặt và khởi chạy **Shizuku** / **Shizuku-Next** (khuyên dùng cho máy không Root) hoặc đã cấp quyền **Root** (Magisk / KernelSU / APatch).
3. **Tải về:** Truy cập mục **[Releases](https://github.com/NgocNam2006/Theme_VH/releases/latest)** để tải tệp `VietHoaTheme-v2.0-release.apk`.
4. **Cập nhật:** Ứng dụng hỗ trợ kiểm tra và tải cập nhật OTA trực tiếp trong mục **Cài đặt → Cập nhật OTA**.

---

## Bản quyền & Miễn trừ trách nhiệm

- **Việt Hoá Theme** là dự án độc lập do **Tsuka @ 2026** phát triển, không trực thuộc hay liên kết chính thức với Xiaomi Inc.
- Toàn bộ tài nguyên chủ đề gốc thuộc quyền sở hữu của tác giả gốc; ứng dụng chỉ cung cấp công cụ chuyển ngữ và tuỳ biến hiển thị cho mục đích cá nhân.
- Việc sử dụng quyền Shizuku / Root để tuỳ chỉnh hệ thống là hoàn toàn tự nguyện; người dùng nên sao lưu dữ liệu quan trọng trước khi thực hiện.
- Xem đầy đủ: [Chính sách bảo mật](docs/PRIVACY_POLICY.md) • [Miễn trừ trách nhiệm pháp lý](docs/DISCLAIMER.md)


---

## Liên hệ & Hỗ trợ

- **Tác giả:** **Tsuka @ 2026**
- **Website:** [hongocnam.id.vn](https://hongocnam.id.vn)
- **Zalo hỗ trợ:** [https://zalo.me/0338152548](https://zalo.me/0338152548) (`0338152548`)
