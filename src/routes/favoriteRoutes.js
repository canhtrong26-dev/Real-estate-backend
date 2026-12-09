// Routes quản lý yêu thích (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { themYeuThich, xoaYeuThich, layDanhSachYeuThich } = require('../controllers/favoriteController');
const { xacThucToken } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/favorites:
 *   get:
 *     summary: Lấy danh sách yêu thích của user
 *     tags: [Yêu thích]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách yêu thích
 */
router.get('/', xacThucToken, layDanhSachYeuThich);

/**
 * @swagger
 * /api/favorites:
 *   post:
 *     summary: Thêm tin đăng vào yêu thích
 *     tags: [Yêu thích]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [realestate_id]
 *             properties:
 *               realestate_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Thêm thành công
 *       400:
 *         description: Đã có trong yêu thích
 */
router.post('/', xacThucToken, themYeuThich);

/**
 * @swagger
 * /api/favorites/{id}:
 *   delete:
 *     summary: Xóa khỏi yêu thích
 *     tags: [Yêu thích]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Xóa thành công
 */
router.delete('/:id', xacThucToken, xoaYeuThich);

module.exports = router;