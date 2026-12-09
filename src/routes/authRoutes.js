// Route đăng ký và đăng nhập (TỰ TẠO)
const express = require('express'); // CÓ SẴN
const router = express.Router(); // CÓ SẴN - tạo bộ định tuyến


const { dangKy, dangNhap, lamMoiToken, dangXuat } = require('../controllers/authController');
const { xacThucToken } = require('../middlewares/authMiddleware');

router.post('/register', dangKy); //đăng ký
router.post('/login', dangNhap); //đăng nhập

router.post('/refresh', lamMoiToken);  // làm mới token
router.post('/logout', xacThucToken, dangXuat); //đăng xuất(cần đăng nhập)
module.exports = router;