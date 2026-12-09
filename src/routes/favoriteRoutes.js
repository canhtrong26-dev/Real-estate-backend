// Routes quản lý yêu thích (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { themYeuThich, xoaYeuThich, layDanhSachYeuThich } = require('../controllers/favoriteController');
const { xacThucToken } = require('../middlewares/authMiddleware');

// tất cả đều cần đăng nhập
router.get('/', xacThucToken, layDanhSachYeuThich);
router.post('/', xacThucToken, themYeuThich);
router.delete('/:id', xacThucToken, xoaYeuThich);

module.exports = router;