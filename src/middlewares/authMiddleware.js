const User = require("../models/User");

// Middleware xác thực JWT token (TỰ TẠO)
const jwt = require("jsonwebtoken");

// Kiểm tra user đã đăng nhập chưa (có token hợp lệ không)
const xacThucToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization; // CÓ SẴN - lấy header Authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Chưa đăng nhập" });
    }

    // Tách token từ "Bearer eyJhbG..." → "eyJhbG..."
    const token = authHeader.split(" ")[1];

    // Giải mã token → lấy id và role
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Gắn thông tin user vào request để controller dùng

    // Kiểm tra tài khoản có bị khoá không
    const user = await User.findByPk(decoded.id, {
      attributes: ["id", "is_active", "refresh_token"], // lấy thêm refresh_token để biết đã đăng xuất chưa
    });

    if (!user || user.is_active === 0) {
      return res.status(403).json({ message: "Tài khoản đã bị khoá" });
    }

    // Đã đăng xuất (refresh_token bị xóa) thì access token cũ cũng hết hiệu lực
    if (!user.refresh_token) {
      return res.status(401).json({ message: "Phiên đăng nhập đã kết thúc" });
    }
    next(); //cho đi tiếp vào controller

  } catch (error) {
    return res.status(401).json({ message: "Token không hợp lệ hoặc hết hạn" });
  }
};

// Kiểm tra role có được phép không
const phanQuyen = (...cacRole) => {
  return (req, res, next) => {
    if (!cacRole.includes(req.user.role)) {
      return res.status(403).json({ message: "Không có quyền truy cập" });
    }
    next();
  };
};

module.exports = { xacThucToken, phanQuyen };
