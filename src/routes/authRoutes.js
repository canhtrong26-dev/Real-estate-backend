// Route đăng ký và đăng nhập (TỰ TẠO)
const express = require('express'); // CÓ SẴN
const router = express.Router(); // CÓ SẴN - tạo bộ định tuyến
const { dangKy, dangNhap } = require('../controllers/authController'); // TỰ TẠO

router.post('/register', dangKy); //đăng ký
router.post('/login', dangNhap); //đăng nhập

module.exports = router;