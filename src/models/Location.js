// Model bảng locations - toạ độ vị trí
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Location = sequelize.define(
  'Location',
  {
    ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Latitude: {
      type: DataTypes.FLOAT, // Vĩ độ
      allowNull: false,
      defaultValue: 0,
    },
    Longitude: {
      type: DataTypes.FLOAT, // Kinh độ
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: 'locations',
    timestamps: false,
  }
);

module.exports = Location;