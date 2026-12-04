// Model bảng employees - thông tin nhân viên
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Employee = sequelize.define(
  'Employee',
  {
    EmployeeID: {
      type: DataTypes.INTEGER, // Mã nhân viên
      primaryKey: true,
      autoIncrement: true,
    },
    LastName: {
      type: DataTypes.STRING(20), // Họ
      allowNull: false,
    },
    FirstName: {
      type: DataTypes.STRING(10), // Tên
      allowNull: false,
    },
    Title: {
      type: DataTypes.STRING(30), // Chức vụ
    },
    TitleOfCourtesy: {
      type: DataTypes.STRING(25), // Danh xưng (Ông, Bà, Cô...)
    },
    BirthDate: {
      type: DataTypes.DATE, // Ngày sinh
    },
    HireDate: {
      type: DataTypes.DATE, // Ngày vào làm
    },
    Address: {
      type: DataTypes.STRING(60), // Địa chỉ
    },
    City: {
      type: DataTypes.STRING(15), // Thành phố
    },
    Region: {
      type: DataTypes.STRING(15), // Khu vực
    },
    PostalCode: {
      type: DataTypes.STRING(10), // Mã bưu chính
    },
    Country: {
      type: DataTypes.STRING(15), // Quốc gia
    },
    HomePhone: {
      type: DataTypes.STRING(24), // Điện thoại nhà
    },
    Extension: {
      type: DataTypes.STRING(4), // Số máy lẻ nội bộ
    },
    Photo: {
      type: DataTypes.STRING(50), // Ảnh đại diện
    },
    Notes: {
      type: DataTypes.TEXT('long'), // Ghi chú
    },
    ReportsTo: {
      type: DataTypes.INTEGER, // Mã nhân viên cấp trên
    },
    Username: {
      type: DataTypes.STRING(50), // Tên đăng nhập
    },
    Password: {
      type: DataTypes.STRING(255), // Mật khẩu - KHÔNG BAO GIỜ trả ra response
    },
    Email: {
      type: DataTypes.STRING(255), // Email
    },
    Activated: {
      type: DataTypes.ENUM('Y', 'N'), // Đã kích hoạt chưa: Y = có, N = không
    },
    Profile: {
      type: DataTypes.TEXT('long'), // Hồ sơ giới thiệu
    },
    UserLevel: {
      type: DataTypes.INTEGER, // Cấp quyền tài khoản
      defaultValue: 0,
    },
  },
  {
    tableName: 'employees',
    timestamps: false,
  }
);

module.exports = Employee;