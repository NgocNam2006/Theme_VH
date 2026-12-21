# Việt Hoá Theme (HyperOS)

> **Công cụ Việt hoá giao diện và tùy biến chủ đề chuyên sâu dành cho thiết bị Xiaomi / Redmi / POCO chạy HyperOS** — hỗ trợ hoạt động ổn định trên cả **HyperOS gốc (chưa patch Theme Manager)** lẫn **HyperOS mod / Root**.

---

## Tổng quan

**Việt Hoá Theme** (do **Tsuka @ 2026** phát triển) giúp người dùng máy Xiaomi/Redmi nội địa Trung Quốc hoặc máy chạy HyperOS dễ dàng chuyển đổi giao diện hệ thống sang **Tiếng Việt đầy đủ**, giữ nguyên hiệu ứng kính mờ **SoftGlass** nguyên bản, và Việt hoá các tệp chủ đề `.mtz` / `.bak` trực tiếp trên điện thoại mà không cần máy tính.

Kho lưu trữ này (`NgocNam2006/Theme_VH`) là **kênh phát hành chính thức** cho:
- **Bản phát hành APK & cập nhật OTA tự động** trong ứng dụng (mục [Releases](https://github.com/NgocNam2006/Theme_VH/releases)).
- **Thư viện Theme đã Việt hoá sẵn** *(đang chuẩn bị cho giai đoạn tiếp theo)*.

---

## Tính năng nổi bật

### 1. Việt hoá nhanh 5 bước chuẩn HyperOS
Quy trình tự động hoá khép kín ngay tại tab **Việt hoá**:
- **Bước 1 — Kết nối Shizuku / Root (`su`):** Tự động nhận diện quyền Shizuku (không cần Root) hoặc Root (Magisk / KernelSU / APatch). Khoá an toàn các thao tác hệ thống cho đến khi thiết bị được cấp quyền.
- **Bước 2 — Chống Reset Theme (Anti-Reset):** Can thiệp và huỷ các tác vụ nền kiểm tra dùng thử / hoàn nguyên chủ đề (`com.android.thememanager`), giữ chủ đề Việt hoá ổn định lâu dài.
- **Bước 3 — Thiết lập ngôn ngữ `vi-VN`:** Đọc nhanh locale hiện tại, bật `vi-VN` chuẩn hệ thống hoặc khôi phục về mặc định chỉ với một chạm.
- **Bước 4 — Theme Mặc Định VN (86 gói hệ thống):** Trích xuất trực tiếp chủ đề mặc định của máy, tích hợp bộ gói Việt hoá hệ thống chuẩn HyperOS (hơn 4.700 chuỗi Cài đặt, SystemUI, Launcher, Điện thoại, Tin nhắn, đồng hồ, lịch, bộ lọc Dark/Light...), đi kèm công tắc **Giữ SoftGlass thông báo** để không làm mất hiệu ứng kính mờ trung tâm điều khiển & thông báo.
- **Bước 5 — Hoàn tất & Kiểm tra:** Xác nhận trạng thái hoàn thiện toàn bộ quy trình.

### 2. Việt hoá tệp `.mtz` / `.bak` cục bộ & Bộ lọc Morph
- **Nhập trực tiếp `.mtz`, `.bak`, `.zip` backup Xiaomi** ngay trên điện thoại.
- **Bộ lọc Morph từng thành phần:** Cho phép chọn chính xác khu vực muốn áp dụng (`Tất cả`, `Khoá`, `Trạng thái`, `Cài đặt`, `SystemUI`, `Home`, `Đồng hồ`, `Icons`) kết hợp tùy chọn **Giữ SoftGlass thông báo**.
- **Dịch an toàn cú pháp XML / MAML:** Tự động dịch chuỗi ngôn ngữ Trung/Anh sang Tiếng Việt, rà soát lại chuỗi còn sót và bảo toàn tuyệt đối biến/biểu thức hệ thống (`#time`, `#weather`, `@string`, `%s`, `ifelse(...)`) để tránh lỗi hiển thị hoặc treo màn hình khoá.
- **Tương thích HyperOS gốc:** Hỗ trợ đóng gói chuẩn **MIUI Backup** và cơ chế nạp hợp lệ trên máy HyperOS gốc không bị lỗi `downloadRight` hay `server is down`, đồng thời hỗ trợ ghi trực tiếp `/data/system/theme/` với máy đã Root.

### 3. Giao diện Cyberpunk & Hệ thống Tài khoản
- **Phong cách Cyberpunk hiện đại:** Giao diện tối sắc nét, nút bấm góc cạnh vát chéo với viền neon rõ ràng, hoàn toàn **không quảng cáo**.
- **Quản lý Tài khoản & Gói PRO:** Hỗ trợ đăng ký, đăng nhập, khôi phục mật khẩu bằng mã OTP qua Email và kích hoạt Key PRO đồng bộ thời gian thực.

### 4. Cập nhật OTA trực tiếp & Nhật ký chẩn đoán
- **Cập nhật OTA trong app:** Tự động kiểm tra phiên bản mới từ [GitHub Releases](https://github.com/NgocNam2006/Theme_VH/releases), tải tệp `.apk` trực tiếp kèm thanh tiến trình `%`, kiểm tra toàn vẹn `SHA-256` và mở cài đặt ngay trong ứng dụng.
- **Nhật ký lỗi (Diagnostic Logger):** Ghi nhận đầy đủ thông tin thiết bị (Model, Codename, Android, HyperOS, Locale, trạng thái Shizuku/Root) và log thao tác / crash giúp chẩn đoán và hỗ trợ kỹ thuật nhanh chóng.

---

## Yêu cầu thiết bị & Cài đặt

1. **Thiết bị:** Điện thoại Xiaomi / Redmi / POCO chạy **HyperOS** (Android 13 trở lên).
2. **Quyền hệ thống:** Đã cài đặt và khởi chạy **Shizuku** (khuyên dùng cho máy không Root) hoặc đã cấp quyền **Root** (Magisk / KernelSU).
3. **Tải về:** Truy cập mục **[Releases](https://github.com/NgocNam2006/Theme_VH/releases)** để tải tệp `VietHoaTheme-*.apk` mới nhất *(bản phát hành chính thức sẽ được đăng tải ngay sau khi hoàn tất giai đoạn kiểm thử cuối)*.
4. **Cập nhật:** Từ các phiên bản sau, ứng dụng sẽ tự động thông báo và tải cập nhật OTA trực tiếp trong mục **Cài đặt → Cập nhật OTA**.

---

## Lộ trình phát triển (Roadmap)

- [x] Khung ứng dụng, quyền Shizuku / Root & Việt hoá nhanh 5 bước
- [x] Hệ thống tài khoản, OTP Email & Kích hoạt Key PRO
- [x] Bộ máy Việt hoá `.mtz` / `.bak`, Bộ lọc Morph & 86 gói hệ thống HyperOS + SoftGlass
- [x] Tối ưu áp dụng ổn định trên HyperOS gốc (khắc phục lỗi `downloadRight` & `server is down`)
- [x] Giao diện Cyberpunk, Cập nhật OTA trong app & Nhật ký lỗi chẩn đoán
- [ ] Hoàn thiện CI/CD Release & phát hành bản cài đặt chính thức đầu tiên
- [ ] Kho Thư viện Theme đã Việt hoá sẵn (lưu trữ trực tiếp tại kho lưu trữ này)

---

## Bản quyền & Miễn trừ trách nhiệm

- **Việt Hoá Theme** là dự án độc lập do **Tsuka @ 2026** phát triển, không trực thuộc hay liên kết chính thức với Xiaomi Inc.
- Toàn bộ tài nguyên chủ đề gốc thuộc quyền sở hữu của tác giả gốc; ứng dụng chỉ cung cấp công cụ chuyển ngữ và tùy biến hiển thị cho mục đích cá nhân.
- Việc sử dụng quyền Shizuku / Root để tùy chỉnh giao diện là hoàn toàn tự nguyện; người dùng nên sao lưu dữ liệu quan trọng trước khi thực hiện.

---

## Liên hệ & Hỗ trợ

- **Tác giả:** **Tsuka @ 2026**
- **Zalo hỗ trợ:** [https://zalo.me/0338152548](https://zalo.me/0338152548) (`0338152548`)
