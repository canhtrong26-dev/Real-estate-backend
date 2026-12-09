// Routes quản lý tin đăng bất động sản 
const express = require('express');
const router = express.Router();
const { taoTinDang, layDanhSach, xemChiTiet, suaTinDang, xoaTinDang, duyetTinDang } = require('../controllers/realestateController');
const { xacThucToken, phanQuyen } = require('../middlewares/authMiddleware');

// ai cũng xem được
router.get('/', layDanhSach);
router.get('/:id', xemChiTiet);

// cần đăng nhập
router.post('/', xacThucToken, taoTinDang);
router.put('/:id', xacThucToken, suaTinDang);
router.delete('/:id', xacThucToken, xoaTinDang);

// chỉ employee/admin mới duyệt được
router.patch('/:id/approve', xacThucToken, phanQuyen('employee', 'admin'), duyetTinDang);

module.exports = router;