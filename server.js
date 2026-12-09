// Điểm khởi chạy ứng dụng - kết nối DB rồi bật server (TỰ TẠO)
require('dotenv').config();

const app = require('./src/app'); // TỰ TẠO - file Express vừa viết
const db = require('./src/models'); // TỰ TẠO - kết nối DB + models

const PORT = process.env.PORT || 5000;

async function khoiDong() {
  try {
    await db.sequelize.authenticate();
    console.log('Kết nối MySQL thành công');

    app.listen(PORT, () => {
      console.log(`Server đang chạy tại http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Không khởi động được server:', error.message);
    process.exit(1);
  }
}

khoiDong();