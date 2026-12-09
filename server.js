// Kiểm tra toàn bộ models và bảng mới
require('dotenv').config();

const db = require('./src/models');

async function kiemTraToanBo() {
  try {
    await db.sequelize.authenticate();
    console.log('Kết nối MySQL thành công\n');

    const danhSachModel = [
      'Province', 'District', 'Ward', 'Street', 'Project', 'Investor',
      'ConstructionContractor', 'DesignUnit', 'Utility', 'RegionLink',
      'MasterLayout', 'AddressMap', 'Realestate', 'Customer', 'Employee',
      'Location', 'Subscription',
      'User', 'RealestateImage', 'Favorite', 'ContactRequest',
    ];

    for (const tenModel of danhSachModel) {
      const soDong = await db[tenModel].count();
      console.log(tenModel.padEnd(25), soDong);
    }

    // Kiểm tra cột mới trong realestate
    const tinDang = await db.Realestate.findOne();
    console.log('\nKiểm tra cột mới trong realestate:');
    console.log('status:', tinDang.status);
    console.log('user_id:', tinDang.user_id);
    console.log('title_unsigned:', tinDang.title_unsigned);

    console.log('\n--- Tất cả OK! ---');
  } catch (error) {
    console.error('Lỗi:', error.message);
    process.exit(1);
  }
}

kiemTraToanBo();