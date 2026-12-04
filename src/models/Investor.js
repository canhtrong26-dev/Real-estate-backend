// Model bảng investor - thông tin chủ đầu tư dự án
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Investor = sequelize.define(
  'Investor',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(1000), // Tên công ty chủ đầu tư
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(5000), // Giới thiệu về công ty
    },
    projects: {
      type: DataTypes.STRING(2000), // Danh sách mã dự án công ty sở hữu
    },
    address: {
      type: DataTypes.INTEGER, // Mã địa chỉ trụ sở (trỏ sang bảng address_map)
    },
    phone: {
      type: DataTypes.STRING(50), // Số điện thoại chính
    },
    phone2: {
      type: DataTypes.STRING(50), // Số điện thoại phụ
    },
    fax: {
      type: DataTypes.STRING(50), // Số fax
    },
    email: {
      type: DataTypes.STRING(200), // Email liên hệ
    },
    website: {
      type: DataTypes.STRING(1000), // Trang web công ty
    },
    note: {
      type: DataTypes.TEXT('medium'), // Ghi chú thêm
    },
  },
  {
    tableName: 'investor',
    timestamps: false,
  }
);

module.exports = Investor;