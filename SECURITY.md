# Chính sách Bảo mật, An toàn & Miễn trừ Trách nhiệm Pháp lý

> **Cập nhật lần cuối:** 01/01/2027  
> **Ứng dụng:** Việt Hoá Theme (`com.hyperthemevn`)  
> **Nhà phát triển:** Hồ Ngọc Nam (Tsuka @ 2026)  
> **Liên hệ:** Zalo `0338152548` • Website `https://hongocnam.id.vn`

---

## 1. Báo cáo Lỗ hổng Bảo mật

Nếu bạn phát hiện lỗ hổng bảo mật hoặc rủi ro rò rỉ dữ liệu liên quan đến ứng dụng **Việt Hoá Theme**, vui lòng **không** mở Issue công khai. Hãy báo cáo riêng tư trực tiếp tới nhà phát triển:
- **Zalo:** [https://zalo.me/0338152548](https://zalo.me/0338152548) (`0338152548`)
- **Website:** [https://hongocnam.id.vn](https://hongocnam.id.vn)

Vui lòng mô tả rõ bước tái hiện và phiên bản ứng dụng để được kiểm tra và khắc phục nhanh nhất.

---

## 2. Chính sách Bảo mật (Privacy Policy)

Ứng dụng **không chứa quảng cáo** và **không bán dữ liệu người dùng**.

### a. Dữ liệu có thể được xử lý
- **Tài khoản (chỉ khi đăng ký / đăng nhập):** họ tên hiển thị, `username`, địa chỉ `email`, mã OTP xác thực (lưu dạng băm HMAC, tự hết hạn). Mật khẩu do **Firebase Authentication** quản lý trực tiếp; ứng dụng không lưu mật khẩu dạng văn bản thuần.
- **Gói PRO & giới thiệu:** trạng thái PRO, thời hạn, Key PRO đã kích hoạt, mã giới thiệu và thống kê lượt giới thiệu. Khi chủ động tạo đơn nâng cấp tự động qua **VietQR (SePay)**, hệ thống lưu mã đơn, số tiền, ngân hàng và trạng thái thanh toán để đối chiếu tự động.
- **Dữ liệu cục bộ trên thiết bị:** ảnh nền **Thiết bị của tôi**, tệp `.mtz` / `.bak`, cấu hình và nhật ký chẩn đoán cục bộ. Ứng dụng **không tự động tải lên** tệp chủ đề, ảnh cá nhân, danh bạ, tin nhắn hay nội dung thông báo cá nhân.

### b. Sử dụng quyền Shizuku / Root
- Chỉ hoạt động khi bạn chủ động kết nối và kích hoạt tính năng: đổi locale hiển thị (`system_locales`), nạp theme qua Theme Store cục bộ (`LOCAL_THEME_STORE` / Slot Swap) hoặc ghi trực tiếp hệ thống (`DIRECT_SYSTEM` — chỉ Root), chống reset chủ đề và tối ưu nhận thông báo FCM (`MILLET_NO_RESTRICT_APP`, Greezer, Autostart AppOps, Doze whitelist).

### c. Dịch vụ bên thứ ba & Bảo mật
- **Google Firebase (Auth & Firestore):** quản lý tài khoản, cấu hình và trạng thái gói dịch vụ (bảo vệ bằng Firestore Security Rules).
- **GitHub Releases (`NgocNam2006/Theme_VH`):** kiểm tra cập nhật OTA, tải APK và danh mục chủ đề.
- **SePay (chỉ khi chọn thanh toán VietQR tự động):** xác nhận giao dịch hợp lệ để kích hoạt gói PRO.
- **Dịch vụ dịch trực tuyến:** chỉ gửi chuỗi văn bản giao diện XML cần chuyển ngữ, không gửi dữ liệu cá nhân.
- Mọi kết nối mạng sử dụng **HTTPS / TLS**.

### d. Quyền của người dùng
- Chỉnh sửa hồ sơ/mật khẩu ngay trong mục **Cài đặt**.
- Yêu cầu hỗ trợ **xoá tài khoản** và dữ liệu liên quan qua Zalo `0338152548`.
- Gỡ bỏ ứng dụng hoặc thu hồi quyền Shizuku/Root bất kỳ lúc nào.

*(Bản đầy đủ: [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md))*

---

## 3. Miễn trừ Trách nhiệm Pháp lý & Bản quyền (Legal Disclaimer)

- **Tính độc lập:** **Việt Hoá Theme** là dự án độc lập, **không trực thuộc, không được tài trợ hay liên kết chính thức** với **Xiaomi Inc.** hoặc **Google LLC**. Bản quyền mã nguồn và giao diện ứng dụng thuộc về **Hồ Ngọc Nam (Tsuka @ 2026)**.
- **Bản quyền tài nguyên theme:** Toàn bộ `.mtz`, `.bak`, hình nền, biểu tượng, phông chữ thuộc quyền sở hữu của tác giả gốc. Ứng dụng chỉ cung cấp công cụ chuyển ngữ và tuỳ chỉnh hiển thị cho mục đích cá nhân, phi thương mại. Yêu cầu gỡ bỏ tài nguyên xin liên hệ Zalo `0338152548`.
- **Miễn trừ trách nhiệm:** Ứng dụng được cung cấp **"nguyên trạng" (AS IS)**. Việc sử dụng quyền **Shizuku / Root** là hoàn toàn tự nguyện; nhà phát triển **Hồ Ngọc Nam (Tsuka)** không chịu trách nhiệm đối với mọi rủi ro phát sinh (lỗi hiển thị, `SystemUI crash`, mất dữ liệu, hoàn nguyên theme khi cập nhật ROM, hoặc ảnh hưởng bảo hành). Khuyến nghị sao lưu dữ liệu quan trọng trước khi tuỳ chỉnh sâu.
- **Quy định tài khoản & gói PRO:** Nghiêm cấm chia sẻ/mua bán trái phép tài khoản hoặc Key PRO, dịch ngược, giả mạo API hay tấn công máy chủ; tài khoản vi phạm sẽ bị khoá hoặc thu hồi quyền sử dụng mà không cần báo trước.

*(Bản đầy đủ: [docs/DISCLAIMER.md](docs/DISCLAIMER.md))*
