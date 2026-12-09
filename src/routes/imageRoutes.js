// Routes quản lý ảnh bất động sản (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { uploadAnh, xoaAnh } = require('../controllers/imageController');
const { xacThucToken } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');

// upload nhiều ảnh (tối đa 10 ảnh)
router.post('/', xacThucToken, upload.array('images', 10), uploadAnh);

// xóa ảnh
router.delete('/:id', xacThucToken, xoaAnh);

module.exports = router;