// Model bảng utilities - danh sách tiện ích của dự án
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Utility = sequelize.define(
  'Utility',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(1000), // Tên tiện ích (hồ bơi, phòng gym...)
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT, // Mô tả tiện ích
    },
    photo: {
      type: DataTypes.STRING(5000), // Đường dẫn ảnh tiện ích
    },
  },
  {
    tableName: 'utilities',
    timestamps: false,
  }
);

module.exports = Utility;