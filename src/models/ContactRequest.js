// Model bảng contact_requests - yêu cầu liên hệ của khách hàng (TỰ TẠO)
const { DataTypes } = require('sequelize'); 
const sequelize = require('../config/database'); 

const ContactRequest = sequelize.define('ContactRequest', {
  id: {
    type: DataTypes.INTEGER, // Mã yêu cầu - tự tăng
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER, // Mã người gửi (liên kết bảng users)
    allowNull: false,
  },
  realestate_id: {
    type: DataTypes.INTEGER, // Mã tin đăng muốn liên hệ (liên kết bảng realestate)
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(100), // Họ tên người gửi
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING(20), // Số điện thoại liên hệ
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(150), // Email liên hệ
    allowNull: true,
  },
  message: {
    type: DataTypes.TEXT, // Nội dung tin nhắn
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('pending', 'contacted', 'closed'), // Trạng thái: chờ / đã liên hệ / đóng
    defaultValue: 'pending',
  },
  created_at: {
    type: DataTypes.DATE, // Ngày gửi yêu cầu
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'contact_requests', // Tên bảng trong MySQL
  timestamps: false,
});

module.exports = ContactRequest;