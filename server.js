// Điểm khởi chạy ứng dụng
require('dotenv').config();

const db = require('./src/models');

// Hàm kiểm tra kết nối và đếm số dòng của toàn bộ bảng
async function kiemTraToanBo() {
  try {
    await db.sequelize.authenticate();
    console.log('Kết nối MySQL thành công\n');

    const danhSachModel = [
      'Province',
      'District',
      'Ward',
      'Street',
      'Project',
      'Investor',
      'ConstructionContractor',
      'DesignUnit',
      'Utility',
      'RegionLink',
      'MasterLayout',
      'AddressMap',
      'Realestate',
      'Customer',
      'Employee',
      'Location',
      'Subscription',
    ];

    for (const tenModel of danhSachModel) {
      const soDong = await db[tenModel].count();
      console.log(tenModel.padEnd(25), soDong);
    }

    // Kiểm tra quan hệ giữa các bảng có khai báo đúng không
    const tinDang = await db.Realestate.findOne({
      include: [
        { model: db.Province, as: 'province' },
        { model: db.District, as: 'district' },
      ],
    });

    console.log('\nKiểm tra quan hệ:');
    console.log('Tin đăng id', tinDang.id, '->', tinDang.province?._name, '->', tinDang.district?._name);
  } catch (error) {
    console.error('Lỗi:', error.message);
    process.exit(1);
  }
}

kiemTraToanBo();