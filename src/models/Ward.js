// Model bảng ward - danh sách phường/xã
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ward = sequelize.define(
  'Ward',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    _name: {
      type: DataTypes.STRING(50), // Tên phường/xã
      allowNull: false,
    },
    _prefix: {
      type: DataTypes.STRING(20), // Loại đơn vị: Phường, Xã, Thị trấn
    },
    _province_id: {
      type: DataTypes.INTEGER, // Mã tỉnh/thành
    },
    _district_id: {
      type: DataTypes.INTEGER, // Mã quận/huyện
    },
  },
  {
    tableName: 'ward',
    timestamps: false,
  }
);

module.exports = Ward;