// Model bảng province - danh sách tỉnh/thành phố
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Province = sequelize.define(
  'Province',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true, // Khoá chính
      autoIncrement: true,
    },
    _name: {
      type: DataTypes.STRING(50), // Tên tỉnh/thành phố
    },
    _code: {
      type: DataTypes.STRING(20), // Mã viết tắt (SG, HN...)
    },
  },
  {
    tableName: 'province',
    timestamps: false,
  }
);

module.exports = Province;