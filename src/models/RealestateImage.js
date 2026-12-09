// Model bảng realestate_images - ảnh của tin đăng bất động sản (TỰ TẠO)
const { DataTypes } = require('sequelize'); 
const sequelize = require('../config/database');


const RealestateImage = sequelize.define('RealestateImage', {
  id: {
    type: DataTypes.INTEGER, // Mã ảnh - tự tăng
    primaryKey: true,
    autoIncrement: true,
  },
  realestate_id: {
    type: DataTypes.INTEGER, // Mã tin đăng (liên kết bảng realestate)
    allowNull: false,
  },
  image_url: {
    type: DataTypes.STRING(500), // Đường dẫn ảnh trên Cloudinary
    allowNull: false,
  },
  public_id: {
    type: DataTypes.STRING(255), // Mã ảnh trên Cloudinary để xoá khi cần
    allowNull: true,
  },
  is_thumbnail: {
    type: DataTypes.TINYINT, // Ảnh đại diện: 1 = có, 0 = không
    defaultValue: 0,
  },
  created_at: {
    type: DataTypes.DATE, // Ngày tải ảnh lên
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'realestate_images',
  timestamps: false,
});

module.exports = RealestateImage;