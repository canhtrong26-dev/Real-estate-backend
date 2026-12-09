// Routes quản lý tin đăng bất động sản (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { taoTinDang, layDanhSach, xemChiTiet, suaTinDang, xoaTinDang, duyetTinDang } = require('../controllers/realestateController');
const { xacThucToken, phanQuyen } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/realestate:
 *   get:
 *     summary: Lấy danh sách tin đăng
 *     tags: [Tin đăng]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Số trang (mặc định 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Số tin mỗi trang (mặc định 10)
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Tìm theo tiêu đề
 *     responses:
 *       200:
 *         description: Danh sách tin đăng
 */
router.get('/', layDanhSach);

/**
 * @swagger
 * /api/realestate/{id}:
 *   get:
 *     summary: Xem chi tiết tin đăng
 *     tags: [Tin đăng]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Chi tiết tin đăng
 *       404:
 *         description: Không tìm thấy
 */
router.get('/:id', xemChiTiet);

/**
 * @swagger
 * /api/realestate:
 *   post:
 *     summary: Tạo tin đăng mới
 *     tags: [Tin đăng]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [address]
 *             properties:
 *               title:
 *                 type: string
 *               address:
 *                 type: string
 *               price:
 *                 type: integer
 *               acreage:
 *                 type: number
 *               description:
 *                 type: string
 *               type:
 *                 type: integer
 *               province_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Tạo thành công
 */
router.post('/', xacThucToken, taoTinDang);

/**
 * @swagger
 * /api/realestate/{id}:
 *   put:
 *     summary: Sửa tin đăng
 *     tags: [Tin đăng]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               price:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 */
router.put('/:id', xacThucToken, suaTinDang);

/**
 * @swagger
 * /api/realestate/{id}:
 *   delete:
 *     summary: Xóa mềm tin đăng
 *     tags: [Tin đăng]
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
router.delete('/:id', xacThucToken, xoaTinDang);

/**
 * @swagger
 * /api/realestate/{id}/approve:
 *   patch:
 *     summary: Duyệt hoặc từ chối tin đăng
 *     tags: [Tin đăng]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [approved, rejected]
 *               reject_reason:
 *                 type: string
 *     responses:
 *       200:
 *         description: Duyệt/từ chối thành công
 */
router.patch('/:id/approve', xacThucToken, phanQuyen('employee', 'admin'), duyetTinDang);

module.exports = router;