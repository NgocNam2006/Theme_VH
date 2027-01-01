# Chính sách Bảo mật — Việt Hoá Theme (HyperOS)

> **Cập nhật lần cuối:** 01/01/2027  
> **Ứng dụng:** Việt Hoá Theme (`com.hyperthemevn`)  
> **Nhà phát triển:** Hồ Ngọc Nam (Tsuka @ 2026)  
> **Liên hệ:** Zalo `0338152548` • Website `https://hongocnam.id.vn`

Chính sách này mô tả cách ứng dụng **Việt Hoá Theme** thu thập, sử dụng, lưu trữ và bảo vệ thông tin khi bạn cài đặt và sử dụng ứng dụng.

---

## 1. Dữ liệu chúng tôi thu thập

Ứng dụng **không chứa quảng cáo** và **không bán dữ liệu người dùng**. Các nhóm dữ liệu có thể được xử lý gồm:

### a. Thông tin tài khoản (chỉ khi bạn đăng ký / đăng nhập)
- Họ tên hiển thị (`displayName`), tên người dùng (`username`), địa chỉ email (`email`).
- Mã OTP xác thực email (được băm bằng HMAC trước khi lưu trữ, tự động hết hạn).
- Mật khẩu được quản lý trực tiếp bởi **Firebase Authentication**; ứng dụng không bao giờ lưu mật khẩu dạng văn bản thuần.

### b. Thông tin gói dịch vụ & giới thiệu
- Trạng thái kích hoạt gói PRO, thời hạn sử dụng, mã kích hoạt (Key PRO) đã dùng.
- Mã giới thiệu (`referralCode`), số lượt giới thiệu và số tiền thưởng dự kiến.
- Khi bạn chủ động tạo đơn nâng cấp tự động qua **VietQR (SePay)**: mã đơn hàng, số tiền, ngân hàng/trạng thái giao dịch (`PENDING` / `PAID` / `UNDERPAID` / `EXPIRED`) nhằm đối chiếu và kích hoạt gói PRO tự động.

### c. Dữ liệu xử lý cục bộ trên thiết bị
- Ảnh nền **Thiết bị của tôi**, tệp chủ đề `.mtz` / `.bak` bạn tự chọn hoặc xuất ra máy, cấu hình cá nhân (`DataStore`), và nhật ký lỗi/chẩn đoán cục bộ chỉ được lưu trên thiết bị của bạn.
- Ứng dụng **không tự động tải lên** tệp `.mtz` / `.bak`, ảnh cá nhân, danh bạ, tin nhắn hay nội dung thông báo cá nhân của bạn.

---

## 2. Cách chúng tôi sử dụng quyền Shizuku / Root

Ứng dụng chỉ yêu cầu quyền **Shizuku** hoặc **Root** khi bạn chủ động kết nối và kích hoạt tính năng tương ứng:
- Đọc/đổi cấu hình ngôn ngữ hiển thị (`system_locales`).
- Nạp gói Việt hoá hoặc chủ đề vào Theme Store cục bộ (`LOCAL_THEME_STORE` / Slot Swap) hoặc ghi trực tiếp hệ thống (`DIRECT_SYSTEM` — chỉ khi có Root).
- Cấu hình chống reset chủ đề và tối ưu nhận thông báo FCM (`MILLET_NO_RESTRICT_APP`, Greezer, Autostart AppOps, Doze whitelist).

Mọi thao tác can thiệp hệ thống đều do người dùng tự khởi chạy trong giao diện ứng dụng.

---

## 3. Dịch vụ bên thứ ba

Ứng dụng có thể kết nối tới các dịch vụ bên thứ ba đáng tin cậy sau:
- **Google Firebase (Authentication & Cloud Firestore):** quản lý đăng nhập, cấu hình ứng dụng và trạng thái gói dịch vụ.
- **GitHub Releases (`NgocNam2006/Theme_VH`):** kiểm tra cập nhật OTA, tải APK chính thức và tải danh mục chủ đề.
- **SePay (chỉ khi bạn chọn thanh toán VietQR tự động):** nhận thông báo giao dịch hợp lệ để kích hoạt gói PRO.
- **Dịch vụ dịch trực tuyến (chỉ khi tính năng dịch online được sử dụng):** chỉ gửi các chuỗi văn bản giao diện cần chuyển ngữ từ tệp XML, không gửi thông tin cá nhân của bạn.

---

## 4. Lưu trữ & Bảo mật

- Kết nối mạng sử dụng giao thức mã hoá **HTTPS / TLS**.
- Các thông tin cấu hình nhạy cảm trong mã nguồn được mã hoá/bảo vệ và chỉ giải mã trong bộ nhớ khi cần.
- Dữ liệu Firestore được kiểm soát truy cập chặt chẽ theo từng tài khoản qua **Firestore Security Rules**.

---

## 5. Quyền của người dùng

Bạn có quyền:
- Xem và chỉnh sửa thông tin hồ sơ (tên hiển thị, username, mật khẩu) ngay trong mục **Cài đặt**.
- Yêu cầu hỗ trợ **xoá tài khoản** và dữ liệu liên quan bằng cách liên hệ qua Zalo `0338152548`.
- Gỡ bỏ ứng dụng hoặc thu hồi quyền Shizuku/Root bất kỳ lúc nào trong cài đặt hệ thống.

---

## 6. Thay đổi chính sách

Chính sách bảo mật có thể được cập nhật theo các phiên bản mới của ứng dụng. Mọi thay đổi sẽ được cập nhật trực tiếp tại kho lưu trữ chính thức này.

---

## 7. Liên hệ

Mọi câu hỏi liên quan đến quyền riêng tư và dữ liệu cá nhân, vui lòng liên hệ:
- **Tác giả:** Hồ Ngọc Nam (Tsuka @ 2026)
- **Zalo:** [https://zalo.me/0338152548](https://zalo.me/0338152548) (`0338152548`)
- **Website:** [https://hongocnam.id.vn](https://hongocnam.id.vn)
