// Routes quản lý yêu cầu liên hệ (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { guiLienHe, layDanhSachLienHe, capNhatTrangThai } = require('../controllers/contactController');
const { xacThucToken, phanQuyen } = require('../middlewares/authMiddleware');

// gửi liên hệ — không bắt buộc đăng nhập
router.post('/', guiLienHe);

// employee/admin xem danh sách + cập nhật trạng thái
router.get('/', xacThucToken, phanQuyen('employee', 'admin'), layDanhSachLienHe);
router.patch('/:id', xacThucToken, phanQuyen('employee', 'admin'), capNhatTrangThai);

module.exports = router;