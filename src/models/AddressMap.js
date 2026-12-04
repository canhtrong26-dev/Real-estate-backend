// Model bảng address_map - địa chỉ và tọa độ của căn nhà
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AddressMap = sequelize.define(
  'AddressMap',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    address: {
      type: DataTypes.STRING(5000), // Địa chỉ dạng chữ
      allowNull: false,
    },
    _lat: {
      type: DataTypes.DOUBLE, // Vĩ độ
      allowNull: false,
    },
    _lng: {
      type: DataTypes.DOUBLE, // Kinh độ
      allowNull: false,
    },
  },
  {
    tableName: 'address_map',
    timestamps: false,
  }
);

module.exports = AddressMap;