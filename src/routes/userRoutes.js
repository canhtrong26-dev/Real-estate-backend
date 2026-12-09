// Routes quản lý user - chỉ admin (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { layDanhSachUser, xemChiTietUser, capNhatUser, xoaUser } = require('../controllers/userController');
const { xacThucToken, phanQuyen } = require('../middlewares/authMiddleware');

// tất cả đều cần đăng nhập + quyền admin
router.get('/', xacThucToken, phanQuyen('admin'), layDanhSachUser);
router.get('/:id', xacThucToken, phanQuyen('admin'), xemChiTietUser);
router.put('/:id', xacThucToken, phanQuyen('admin'), capNhatUser);
router.delete('/:id', xacThucToken, phanQuyen('admin'), xoaUser);

module.exports = router;