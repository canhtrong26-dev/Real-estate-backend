// Script tạo các bảng MỚI (không đụng 17 bảng gốc của đề bài)

// lệnh chạy: npm run db:setup


require('dotenv').config();

const sequelize = require('../src/config/database');


const User = require('../src/models/User');
const RealestateImage = require('../src/models/RealestateImage');
const Favorite = require('../src/models/Favorite');
const ContactRequest = require('../src/models/ContactRequest');

// Danh sách các bảng MỚI cần tạo (thêm vào đây khi có bảng mới)
const bangMoi = [User, RealestateImage, Favorite, ContactRequest];

async function taoBangMoi() {
  try {
    await sequelize.authenticate(); //Thử kết nối MySQL, nếu sai host/user/password thì báo lỗi
    console.log('Kết nối MySQL thành công\n');

    for (const model of bangMoi) {
      await model.sync(); // Tạo bảng nếu chưa có, KHÔNG đụng bảng đã tồn tại
      console.log(` Bảng "${model.getTableName()}" — sẵn sàng`);
    }

    console.log('\nTạo bảng mới hoàn tất!');
    process.exit(0);
  } catch (error) {
    console.error(' Lỗi:', error.message);
    process.exit(1);
  }
}

taoBangMoi();