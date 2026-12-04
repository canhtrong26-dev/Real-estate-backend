// Model bảng project - thông tin dự án bất động sản
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Project = sequelize.define(
  'Project',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    _name: {
      type: DataTypes.STRING(200), // Tên dự án
    },
    _province_id: {
      type: DataTypes.INTEGER, // Mã tỉnh/thành
    },
    _district_id: {
      type: DataTypes.INTEGER, // Mã quận/huyện
    },
    _ward_id: {
      type: DataTypes.INTEGER, // Mã phường/xã
    },
    _street_id: {
      type: DataTypes.INTEGER, // Mã đường/phố
    },
    address: {
      type: DataTypes.STRING(1000), // Địa chỉ dự án
    },
    slogan: {
      type: DataTypes.TEXT('medium'), // Khẩu hiệu dự án
    },
    description: {
      type: DataTypes.TEXT, // Mô tả giới thiệu dự án
    },
    acreage: {
      type: DataTypes.DECIMAL(20, 2), // Tổng diện tích khu đất (m2)
    },
    construct_area: {
      type: DataTypes.DECIMAL(20, 2), // Diện tích xây dựng (m2)
    },
    num_block: {
      type: DataTypes.SMALLINT, // Số toà nhà (block)
    },
    num_floors: {
      type: DataTypes.STRING(500), // Số tầng mỗi toà, dạng khoảng (VD: 20-38)
    },
    num_apartment: {
      type: DataTypes.INTEGER, // Tổng số căn hộ
      allowNull: false,
    },
    apartmentt_area: {
      type: DataTypes.STRING(500), // Diện tích căn hộ, dạng khoảng (VD: 50-120)
    },
    investor: {
      type: DataTypes.INTEGER, // Mã chủ đầu tư
      allowNull: false,
    },
    construction_contractor: {
      type: DataTypes.INTEGER, // Mã nhà thầu xây dựng
    },
    design_unit: {
      type: DataTypes.INTEGER, // Mã đơn vị thiết kế
      field: 'design unit',
    },
    utilities: {
      type: DataTypes.STRING(1000), // Danh sách mã tiện ích, ngăn bởi dấu phẩy
      allowNull: false,
    },
    region_link: {
      type: DataTypes.STRING(1000), // Danh sách mã địa điểm gần, ngăn bởi dấu phẩy
      allowNull: false,
    },
    photo: {
      type: DataTypes.STRING(5000), // Đường dẫn ảnh dự án
    },
    _lat: {
      type: DataTypes.DOUBLE, // Vĩ độ
    },
    _lng: {
      type: DataTypes.DOUBLE, // Kinh độ
    },
  },
  {
    tableName: 'project',
    timestamps: false,
  }
);

module.exports = Project;