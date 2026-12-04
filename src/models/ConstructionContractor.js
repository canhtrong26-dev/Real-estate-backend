// Model bảng construction_contractor - thông tin nhà thầu xây dựng dự án
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ConstructionContractor = sequelize.define(
  'ConstructionContractor',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(1000), // Tên công ty nhà thầu
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(5000), // Giới thiệu về công ty
    },
    projects: {
      type: DataTypes.STRING(2000), // Danh sách mã dự án công ty thi công
    },
    address: {
      type: DataTypes.INTEGER, // Mã địa chỉ trụ sở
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
    tableName: 'construction_contractor',
    timestamps: false,
  }
);

module.exports = ConstructionContractor;