// Model bảng region_link - địa điểm kết nối khu vực quanh dự án
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const RegionLink = sequelize.define(
  'RegionLink',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(1000), // Tên địa điểm (chợ, trường học, bệnh viện...)
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT, // Mô tả địa điểm
    },
    photo: {
      type: DataTypes.STRING(5000), // Đường dẫn ảnh địa điểm
    },
    address: {
      type: DataTypes.STRING(5000), // Địa chỉ địa điểm
    },
    _lat: {
      type: DataTypes.DOUBLE, // Vĩ độ
    },
    _lng: {
      type: DataTypes.DOUBLE, // Kinh độ
    },
  },
  {
    tableName: 'region_link',
    timestamps: false,
  }
);

module.exports = RegionLink;