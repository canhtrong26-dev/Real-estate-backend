// Model bảng master_layout - mặt bằng điển hình các tầng trong dự án
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MasterLayout = sequelize.define(
  'MasterLayout',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(1000), // Tên mặt bằng
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(5000), // Mô tả mặt bằng
    },
    project_id: {
      type: DataTypes.INTEGER, // Mã dự án chứa mặt bằng này
      allowNull: false,
    },
    acreage: {
      type: DataTypes.DECIMAL(12, 2), // Tổng diện tích mặt bằng (m2)
    },
    apartment_list: {
      type: DataTypes.STRING(1000), // Danh sách căn hộ điển hình của mặt bằng
    },
    photo: {
      type: DataTypes.STRING(5000), // Đường dẫn ảnh sơ đồ mặt bằng
    },
    date_create: {
      type: DataTypes.DATE, // Ngày tạo
    },
    date_update: {
      type: DataTypes.DATE, // Ngày cập nhật
    },
  },
  {
    tableName: 'master_layout',
    timestamps: false,
  }
);

module.exports = MasterLayout;