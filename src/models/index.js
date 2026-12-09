// Gom toàn bộ models và khai báo quan hệ giữa các bảng
const sequelize = require('../config/database');

const Province = require('./Province');
const District = require('./District');
const Ward = require('./Ward');
const Street = require('./Street');
const Project = require('./Project');
const Investor = require('./Investor');
const ConstructionContractor = require('./ConstructionContractor');
const DesignUnit = require('./DesignUnit');
const Utility = require('./Utility');
const RegionLink = require('./RegionLink');
const MasterLayout = require('./MasterLayout');
const AddressMap = require('./AddressMap');
const Realestate = require('./Realestate');
const Customer = require('./Customer');
const Employee = require('./Employee');
const Location = require('./Location');
const Subscription = require('./Subscription');
const User = require('./User');
const RealestateImage = require('./RealestateImage');
const Favorite = require('./Favorite');
const ContactRequest = require('./ContactRequest');

// Tắt tạo ràng buộc khoá ngoại trong MySQL, chỉ khai báo quan hệ ở tầng code
const khongRangBuoc = { constraints: false };

// Quan hệ địa chỉ: Tỉnh -> Quận -> Phường/Đường
Province.hasMany(District, { foreignKey: '_province_id', as: 'districts', ...khongRangBuoc });
District.belongsTo(Province, { foreignKey: '_province_id', as: 'province', ...khongRangBuoc });

District.hasMany(Ward, { foreignKey: '_district_id', as: 'wards', ...khongRangBuoc });
Ward.belongsTo(District, { foreignKey: '_district_id', as: 'district', ...khongRangBuoc });

District.hasMany(Street, { foreignKey: '_district_id', as: 'streets', ...khongRangBuoc });
Street.belongsTo(District, { foreignKey: '_district_id', as: 'district', ...khongRangBuoc });

// Quan hệ dự án với địa chỉ
Project.belongsTo(Province, { foreignKey: '_province_id', as: 'province', ...khongRangBuoc });
Project.belongsTo(District, { foreignKey: '_district_id', as: 'district', ...khongRangBuoc });
Project.belongsTo(Ward, { foreignKey: '_ward_id', as: 'ward', ...khongRangBuoc });
Project.belongsTo(Street, { foreignKey: '_street_id', as: 'street', ...khongRangBuoc });

// Quan hệ dự án với các đối tác
Project.belongsTo(Investor, { foreignKey: 'investor', as: 'investorInfo', ...khongRangBuoc });
Project.belongsTo(ConstructionContractor, { foreignKey: 'construction_contractor', as: 'contractor', ...khongRangBuoc });
Project.belongsTo(DesignUnit, { foreignKey: 'design_unit', as: 'designer', ...khongRangBuoc });

// Quan hệ dự án với mặt bằng
Project.hasMany(MasterLayout, { foreignKey: 'project_id', as: 'layouts', ...khongRangBuoc });
MasterLayout.belongsTo(Project, { foreignKey: 'project_id', as: 'project', ...khongRangBuoc });

// Quan hệ tin đăng với địa chỉ
Realestate.belongsTo(Province, { foreignKey: 'province_id', as: 'province', ...khongRangBuoc });
Realestate.belongsTo(District, { foreignKey: 'district_id', as: 'district', ...khongRangBuoc });
Realestate.belongsTo(Ward, { foreignKey: 'wards_id', as: 'ward', ...khongRangBuoc });
Realestate.belongsTo(Street, { foreignKey: 'street_id', as: 'street', ...khongRangBuoc });

// Quan hệ tin đăng với dự án và khách hàng
Realestate.belongsTo(Project, { foreignKey: 'project_id', as: 'project', ...khongRangBuoc });
Project.hasMany(Realestate, { foreignKey: 'project_id', as: 'listings', ...khongRangBuoc });

Realestate.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer', ...khongRangBuoc });
Customer.hasMany(Realestate, { foreignKey: 'customer_id', as: 'listings', ...khongRangBuoc });

// Quan hệ tin đăng với tài khoản user (bảng mới)
User.hasMany(Realestate, { foreignKey: 'user_id', as: 'listings', ...khongRangBuoc });
Realestate.belongsTo(User, { foreignKey: 'user_id', as: 'user', ...khongRangBuoc });

// Quan hệ ảnh tin đăng (bảng mới - CÓ khoá ngoại thật)
Realestate.hasMany(RealestateImage, { foreignKey: 'realestate_id', as: 'images' });
RealestateImage.belongsTo(Realestate, { foreignKey: 'realestate_id', as: 'realestate' });

// Quan hệ yêu thích (bảng mới)
User.hasMany(Favorite, { foreignKey: 'user_id', as: 'favorites' });
Favorite.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Realestate.hasMany(Favorite, { foreignKey: 'realestate_id', as: 'favorites' });
Favorite.belongsTo(Realestate, { foreignKey: 'realestate_id', as: 'realestate' });

// Quan hệ yêu cầu liên hệ (bảng mới)
User.hasMany(ContactRequest, { foreignKey: 'user_id', as: 'contactRequests' });
ContactRequest.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Realestate.hasMany(ContactRequest, { foreignKey: 'realestate_id', as: 'contactRequests' });
ContactRequest.belongsTo(Realestate, { foreignKey: 'realestate_id', as: 'realestate' });


module.exports = {
  sequelize,
  Province,
  District,
  Ward,
  Street,
  Project,
  Investor,
  ConstructionContractor,
  DesignUnit,
  Utility,
  RegionLink,
  MasterLayout,
  AddressMap,
  Realestate,
  Customer,
  Employee,
  Location,
  Subscription,
  User,
  RealestateImage,
  Favorite,
  ContactRequest,
  
};