// Model bảng district - danh sách quận/huyện
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const District = sequelize.define(
  'District',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    _name: {
      type: DataTypes.STRING(100), // Tên quận/huyện
    },
    _prefix: {
      type: DataTypes.STRING(20), // Loại đơn vị: Quận, Huyện, Thị xã
    },
    _province_id: {
      type: DataTypes.INTEGER, // Mã tỉnh/thành chứa quận này
    },
  },
  {
    tableName: 'district',
    timestamps: false,
  }
);

module.exports = District;