// Model bảng users - tài khoản đăng nhập hệ thống (TỰ TẠO)
const { DataTypes } = require('sequelize'); 
const sequelize = require('../config/database'); 

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER, // Mã tài khoản - tự tăng
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(100), // Họ tên người dùng
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(150), // Email đăng nhập - không được trùng
    allowNull: false,
    unique: true,
  },
  phone: {
    type: DataTypes.STRING(20), // Số điện thoại
    allowNull: true,
  },
  password: {
    type: DataTypes.STRING(255), // Mật khẩu đã mã hoá bcrypt - KHÔNG BAO GIỜ trả ra response
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('customer', 'employee', 'admin'), // Vai trò: khách / nhân viên / quản trị
    allowNull: false,
    defaultValue: 'customer',
  },
  avatar: {
    type: DataTypes.STRING(500), // Đường dẫn ảnh đại diện trên Cloudinary
    allowNull: true,
  },
  avatar_public_id: {
    type: DataTypes.STRING(255), // Mã ảnh trên Cloudinary để xoá khi cần
    allowNull: true,
  },
  is_active: {
    type: DataTypes.TINYINT, // Tài khoản hoạt động: 1 = có, 0 = bị khoá
    allowNull: false,
    defaultValue: 1,
  },
  created_at: {
    type: DataTypes.DATE, // Ngày tạo tài khoản
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE, // Ngày sửa cuối
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  refresh_token: {
    type: DataTypes.TEXT, // Refresh token hiện tại - dùng để xác thực và đăng xuất
    allowNull: true,
  },
}, {
  tableName: 'users', // Tên bảng trong MySQL
  timestamps: false, // Tắt tự động thêm createdAt/updatedAt vì đã khai báo thủ công
});

module.exports = User;