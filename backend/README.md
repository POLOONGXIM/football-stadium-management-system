# ⚽ Football Booking System - Backend API

Backend API cho hệ thống đặt sân bóng đá, xây dựng với Node.js, Express, MongoDB và Socket.IO.

## 🚀 Công Nghệ

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Socket.IO** - Real-time communication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email service
- **Stripe** - Payment processing

## 📦 Cài Đặt

### Yêu Cầu
- Node.js 16+
- MongoDB 5+
- npm hoặc yarn

### Các Bước

1. **Cài đặt dependencies**
```bash
cd backend
npm install
```

2. **Cấu hình môi trường**
```bash
cp .env.example .env
```

Chỉnh sửa file `.env` với thông tin của bạn:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/football-booking
JWT_SECRET=your-secret-key
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
STRIPE_SECRET_KEY=your-stripe-key
```

3. **Chạy MongoDB**
```bash
mongod
```

4. **Chạy server**
```bash
# Development
npm run dev

# Production
npm start
```

Server sẽ chạy tại `http://localhost:5000`

## 📁 Cấu Trúc Thư Mục

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── auth.controller.js   # Authentication logic
│   ├── booking.controller.js
│   ├── field.controller.js
│   ├── match.controller.js
│   ├── tournament.controller.js
│   ├── review.controller.js
│   ├── voucher.controller.js
│   ├── notification.controller.js
│   ├── payment.controller.js
│   ├── stats.controller.js
│   └── user.controller.js
├── middleware/
│   ├── auth.js              # JWT authentication
│   └── errorHandler.js      # Error handling
├── models/
│   ├── User.model.js
│   ├── Field.model.js
│   ├── Booking.model.js
│   ├── Review.model.js
│   ├── Match.model.js
│   ├── Tournament.model.js
│   ├── Voucher.model.js
│   └── Notification.model.js
├── routes/
│   ├── auth.routes.js
│   ├── booking.routes.js
│   ├── field.routes.js
│   ├── match.routes.js
│   ├── tournament.routes.js
│   ├── review.routes.js
│   ├── voucher.routes.js
│   ├── notification.routes.js
│   ├── payment.routes.js
│   ├── stats.routes.js
│   └── user.routes.js
├── utils/
│   ├── generateToken.js     # JWT token generation
│   └── sendEmail.js         # Email utility
├── .env.example
├── package.json
├── server.js                # Entry point
└── README.md
```

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register          # Đăng ký
POST   /api/auth/login             # Đăng nhập
GET    /api/auth/me                # Lấy thông tin user
POST   /api/auth/forgot-password   # Quên mật khẩu
PUT    /api/auth/reset-password/:token
PUT    /api/auth/update-password
```

### Users
```
GET    /api/users/profile          # Lấy profile
PUT    /api/users/profile          # Cập nhật profile
POST   /api/users/favorites/:fieldId
DELETE /api/users/favorites/:fieldId
```

### Fields
```
GET    /api/fields                 # Danh sách sân
GET    /api/fields/:id             # Chi tiết sân
POST   /api/fields                 # Tạo sân (owner/admin)
PUT    /api/fields/:id             # Cập nhật sân
DELETE /api/fields/:id             # Xóa sân
GET    /api/fields/:id/availability
```

### Bookings
```
GET    /api/bookings               # Danh sách đặt sân
GET    /api/bookings/:id           # Chi tiết đặt sân
POST   /api/bookings               # Tạo đặt sân
PUT    /api/bookings/:id           # Cập nhật
PUT    /api/bookings/:id/cancel    # Hủy đặt sân
PUT    /api/bookings/:id/check-in  # Check-in
```

### Reviews
```
GET    /api/reviews/field/:fieldId # Đánh giá của sân
POST   /api/reviews                # Tạo đánh giá
```

### Matches (Ghép kèo)
```
GET    /api/matches                # Danh sách ghép kèo
POST   /api/matches                # Tạo lời mời
PUT    /api/matches/:id/accept     # Chấp nhận
```

### Tournaments
```
GET    /api/tournaments            # Danh sách giải đấu
GET    /api/tournaments/:id        # Chi tiết giải
POST   /api/tournaments            # Tạo giải
POST   /api/tournaments/:id/register
```

### Vouchers
```
GET    /api/vouchers               # Danh sách voucher
POST   /api/vouchers/validate      # Kiểm tra voucher
POST   /api/vouchers               # Tạo voucher (admin)
```

### Notifications
```
GET    /api/notifications          # Danh sách thông báo
PUT    /api/notifications/:id/read # Đánh dấu đã đọc
```

### Payments
```
POST   /api/payments/create-intent # Tạo payment intent
POST   /api/payments/confirm       # Xác nhận thanh toán
```

### Stats (Admin)
```
GET    /api/stats                  # Thống kê tổng quan
GET    /api/stats/revenue          # Doanh thu
```

## 🔐 Authentication

API sử dụng JWT Bearer token. Thêm token vào header:

```
Authorization: Bearer <your-token>
```

## 📊 Database Models

### User
- name, email, phone, password
- role: guest, customer, field_owner, staff, admin
- favorites: [Field]

### Field
- name, owner, type, description
- address, images, amenities
- priceList, openingHours
- rating, reviewCount, status

### Booking
- user, field, date, timeSlots
- additionalServices, totalAmount
- paymentMethod, paymentStatus
- status, qrCode, checkInTime

### Review
- user, field, booking
- rating, comment, images

### Match
- creator, teamName, level
- booking, field, date
- status, opponent, messages

### Tournament
- name, organizer, field
- startDate, endDate
- registeredTeams, matches
- standings, status

### Voucher
- code, description
- discountType, discountValue
- startDate, endDate
- usageLimit, usageCount

### Notification
- user, type, title, message
- isRead, readAt

## 🔄 Real-time Features (Socket.IO)

### Events
```javascript
// Client -> Server
socket.emit('join-chat', matchId)
socket.emit('send-message', { matchId, message })

// Server -> Client
socket.on('receive-message', (data) => {})
```

## 📧 Email Templates

Hệ thống gửi email tự động cho:
- Đăng ký tài khoản
- Xác nhận đặt sân
- Nhắc nhở trước giờ đá
- Hủy đặt sân
- Hoàn tiền
- Đặt lại mật khẩu

## 💳 Payment Integration

Tích hợp Stripe cho thanh toán online:
- Thẻ ATM/Credit
- Ví điện tử (Momo, ZaloPay)
- Chuyển khoản ngân hàng

## 🛡️ Security

- Password hashing với bcrypt
- JWT authentication
- Input validation
- Rate limiting (recommended)
- CORS configuration
- Environment variables

## 🧪 Testing

```bash
# Run tests (khi có)
npm test
```

## 📝 Error Handling

API trả về lỗi theo format:
```json
{
  "success": false,
  "message": "Error message"
}
```

Status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## 🚀 Deployment

### Heroku
```bash
heroku create football-booking-api
heroku config:set NODE_ENV=production
git push heroku main
```

### Docker
```bash
docker build -t football-booking-api .
docker run -p 5000:5000 football-booking-api
```

## 📈 Performance

- Database indexing
- Query optimization
- Caching (Redis recommended)
- Load balancing
- CDN for static files

## 🔧 Maintenance

- Regular database backups
- Log monitoring
- Security updates
- Performance monitoring

## 📞 Support

- Email: support@footballbooking.vn
- Documentation: /api/docs (Swagger - tùy chọn)

## 📄 License

MIT License

---

**Developed by Football Booking Team** ⚽
