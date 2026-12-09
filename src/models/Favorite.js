// Model bảng favorites - tin đăng yêu thích của người dùng (TỰ TẠO)
const { DataTypes } = require('sequelize'); 
const sequelize = require('../config/database'); 
const Favorite = sequelize.define('Favorite', {
  id: {
    type: DataTypes.INTEGER, // Mã yêu thích - tự tăng
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER, // Mã người dùng (liên kết bảng users)
    allowNull: false,
  },
  realestate_id: {
    type: DataTypes.INTEGER, // Mã tin đăng (liên kết bảng realestate)
    allowNull: false,
  },
  created_at: {
    type: DataTypes.DATE, // Ngày thêm yêu thích
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'favorites', // Tên bảng trong MySQL
  timestamps: false,
});

module.exports = Favorite;