// Model bảng subscriptions - đăng ký nhận thông báo đẩy
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Subscription = sequelize.define(
  'Subscription',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user: {
      type: DataTypes.STRING(255), // Tên người đăng ký
    },
    endpoint: {
      type: DataTypes.TEXT('long'), // Địa chỉ trình duyệt nhận thông báo
      allowNull: false,
    },
    publickey: {
      type: DataTypes.STRING(255), // Khoá công khai để mã hoá thông báo
      allowNull: false,
    },
    authenticationtoken: {
      type: DataTypes.STRING(255), // Mã xác thực của trình duyệt
      allowNull: false,
    },
    contentencoding: {
      type: DataTypes.STRING(255), // Kiểu mã hoá nội dung
      allowNull: false,
    },
  },
  {
    tableName: 'subscriptions',
    timestamps: false,
  }
);

module.exports = Subscription;