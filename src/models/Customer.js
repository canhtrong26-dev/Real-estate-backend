// Model bảng customers - thông tin khách hàng
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Customer = sequelize.define(
  'Customer',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    contact_name: {
      type: DataTypes.STRING(255), // Tên khách hàng
    },
    contact_title: {
      type: DataTypes.STRING(30), // Chức danh (Ông, Bà, Giám đốc...)
    },
    address: {
      type: DataTypes.STRING(200), // Địa chỉ
    },
    mobile: {
      type: DataTypes.STRING(80), // Số điện thoại
    },
    email: {
      type: DataTypes.STRING(24), // Email
    },
    note: {
      type: DataTypes.STRING(5000), // Ghi chú thêm
    },
    create_by: {
      type: DataTypes.INTEGER, // Người tạo bản ghi
    },
    update_by: {
      type: DataTypes.INTEGER, // Người sửa cuối cùng
    },
    create_date: {
      type: DataTypes.DATE, // Ngày tạo
    },
    update_date: {
      type: DataTypes.DATE, // Ngày sửa cuối
    },
  },
  {
    tableName: 'customers',
    timestamps: false,
  }
);

module.exports = Customer;