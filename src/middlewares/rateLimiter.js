// Middleware giới hạn số lần request (TỰ TẠO)
const rateLimit = require('express-rate-limit');

// Giới hạn đăng nhập: tối đa 5 lần / 15 phút / 1 IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 phút (tính bằng mili giây)
  max: 5, // tối đa 5 request
  message: {
    message: 'Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau 15 phút.'
  },
  standardHeaders: true, // trả về thông tin giới hạn trong header
  legacyHeaders: false, // tắt header cũ X-RateLimit-*
});

module.exports = { loginLimiter };