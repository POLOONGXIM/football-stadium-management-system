# ⚽ Hệ Thống Đặt Sân Bóng Đá

Hệ thống đặt sân bóng đá hiện đại với giao diện thân thiện, màu xanh chủ đạo của sân cỏ.

## 🎯 Tính Năng Chính

### ✅ Đã Triển Khai
1. **Quản lý sân bóng** - Hiển thị danh sách sân với đầy đủ thông tin
2. **Đặt sân trực tuyến** - Chọn ngày, giờ và dịch vụ đi kèm
3. **Thanh toán online** - Hỗ trợ nhiều phương thức thanh toán
4. **Quản lý lịch đặt** - Xem lịch sử đặt sân, hủy và hoàn tiền
5. **Quản lý người dùng** - Đăng ký, đăng nhập, quản lý thông tin
6. **Báo cáo doanh thu** - Dashboard quản trị với thống kê
7. **Tìm đối thủ ghép kèo** - Kết nối các đội bóng
8. **Thuê sân tổ chức giải** - Quản lý giải đấu
9. **Đánh giá sân** - Hệ thống đánh giá và nhận xét

### 🚀 Tính Năng Nâng Cao (Sẵn Sàng Tích Hợp)
1. **Thông báo tự động** - Email, SMS, Push notification
2. **Hủy và hoàn tiền** - Quy trình hoàn tiền tự động
3. **Khuyến mãi / Mã giảm giá** - Hệ thống voucher
4. **Dịch vụ đi kèm** - Nước uống, áo bib, bóng, trọng tài, giày
5. **Danh sách yêu thích** - Lưu sân yêu thích
6. **Khiếu nại và hỗ trợ** - Hệ thống ticket
7. **Phân quyền chi tiết** - Khách, Khách hàng, Chủ sân, Nhân viên, Admin
8. **Nhật ký hoạt động** - Audit log
9. **Thống kê và phân tích** - Báo cáo chi tiết
10. **Quản lý giải đấu** - Lịch thi đấu, bảng xếp hạng
11. **Check-in QR Code** - Xác nhận đến sân
12. **Chat giữa các đội** - Trao đổi khi ghép kèo
13. **Tìm kiếm và lọc** - Theo khu vực, loại sân, giá, đánh giá
14. **Chính sách giá linh hoạt** - Giá theo giờ cao điểm
15. **Quản lý bảo trì sân** - Đánh dấu sân đang sửa chữa

## 🎨 Thiết Kế

- **Màu chủ đạo**: Xanh lá cây (#10b981) - màu của sân cỏ
- **Giao diện**: Hiện đại, responsive, thân thiện
- **UX**: Đơn giản, dễ sử dụng, trực quan
- **Icons**: Lucide React
- **Animations**: Smooth transitions và fade-in effects

## 🛠️ Công Nghệ

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Styling**: CSS-in-JS với CSS Variables
- **Date Handling**: date-fns

## 📦 Cài Đặt

### Yêu Cầu
- Node.js 16+ 
- npm hoặc yarn

### Các Bước

1. **Cài đặt dependencies**
```bash
npm install
```

2. **Chạy development server**
```bash
npm run dev
```

3. **Build cho production**
```bash
npm run build
```

4. **Preview production build**
```bash
npm run preview
```

## 📁 Cấu Trúc Thư Mục

```
football-booking-system/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header với navigation
│   │   └── Footer.jsx          # Footer với thông tin liên hệ
│   ├── pages/
│   │   ├── HomePage.jsx        # Trang chủ
│   │   ├── FieldsPage.jsx      # Danh sách sân
│   │   ├── FieldDetailPage.jsx # Chi tiết sân
│   │   ├── BookingPage.jsx     # Đặt sân
│   │   ├── MyBookingsPage.jsx  # Lịch đặt của tôi
│   │   ├── FindOpponentPage.jsx # Tìm đối thủ
│   │   ├── TournamentsPage.jsx # Giải đấu
│   │   ├── ProfilePage.jsx     # Thông tin cá nhân
│   │   ├── AdminDashboard.jsx  # Quản trị
│   │   ├── LoginPage.jsx       # Đăng nhập
│   │   └── RegisterPage.jsx    # Đăng ký
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Các Trang Chính

### 1. Trang Chủ (/)
- Hero section với search bar
- Thống kê hệ thống
- Tính năng nổi bật
- Sân bóng phổ biến
- Call-to-action

### 2. Danh Sách Sân (/fields)
- Bộ lọc theo khu vực, loại sân, giá, đánh giá
- Tìm kiếm
- Sắp xếp
- Grid view với thông tin chi tiết
- Yêu thích

### 3. Chi Tiết Sân (/fields/:id)
- Gallery ảnh
- Thông tin chi tiết
- Tiện nghi
- Bảng giá
- Đánh giá
- Booking sidebar

### 4. Đặt Sân (/booking/:fieldId)
- Chọn ngày
- Chọn khung giờ
- Dịch vụ đi kèm
- Mã giảm giá
- Phương thức thanh toán
- Tóm tắt đơn hàng

### 5. Lịch Đặt (/my-bookings)
- Tab: Sắp tới, Đã hoàn thành, Đã hủy
- QR Code check-in
- Hủy đặt
- Đánh giá sân
- Tải vé

### 6. Tìm Đối Thủ (/find-opponent)
- Danh sách lời mời ghép kèo
- Tạo lời mời mới
- Chat với đội khác
- Chấp nhận ghép kèo

### 7. Giải Đấu (/tournaments)
- Danh sách giải đấu
- Thông tin giải
- Đăng ký tham gia
- Tạo giải mới

### 8. Admin Dashboard (/admin)
- Thống kê doanh thu
- Lượt đặt
- Khách hàng
- Tỷ lệ lấp đầy

## 🎨 Màu Sắc

```css
--primary-green: #10b981      /* Xanh chính */
--primary-green-dark: #059669 /* Xanh đậm */
--primary-green-light: #34d399 /* Xanh nhạt */
--grass-green: #16a34a        /* Xanh cỏ */
--dark-green: #065f46         /* Xanh tối */
--light-green: #d1fae5        /* Xanh sáng */
```

## 📱 Responsive

- **Desktop**: 1280px+
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🔐 Phân Quyền

1. **Khách vãng lai**: Xem sân, tìm kiếm
2. **Khách hàng**: Đặt sân, quản lý lịch, tìm đối thủ
3. **Chủ sân**: Quản lý sân của mình
4. **Nhân viên**: Xử lý đơn đặt, check-in
5. **Quản trị viên**: Toàn quyền hệ thống

## 🚀 Triển Khai

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

## 📝 Ghi Chú

- Đây là frontend demo với dữ liệu mẫu
- Cần tích hợp backend API để hoạt động đầy đủ
- Các tính năng thanh toán, thông báo cần tích hợp service thứ 3
- QR Code, chat cần thêm thư viện

## 🤝 Đóng Góp

Mọi đóng góp đều được chào đón! Vui lòng tạo issue hoặc pull request.

## 📄 License

MIT License

## 📞 Liên Hệ

- Email: support@footballbooking.vn
- Phone: 1900 1234
- Website: footballbooking.vn

---

**Phát triển bởi Football Booking Team** ⚽
