// Model bảng street - danh sách đường/phố
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Street = sequelize.define(
  'Street',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    _name: {
      type: DataTypes.STRING(100), // Tên đường/phố
    },
    _prefix: {
      type: DataTypes.STRING(20), // Loại: Đường, Phố, Quốc lộ
    },
    _province_id: {
      type: DataTypes.INTEGER, // Mã tỉnh/thành
    },
    _district_id: {
      type: DataTypes.INTEGER, // Mã quận/huyện
    },
  },
  {
    tableName: 'street',
    timestamps: false,
  }
);

module.exports = Street;