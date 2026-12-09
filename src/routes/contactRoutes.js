// Routes quản lý yêu cầu liên hệ (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { guiLienHe, layDanhSachLienHe, capNhatTrangThai } = require('../controllers/contactController');
const { xacThucToken, phanQuyen } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/contacts:
 *   post:
 *     summary: Gửi yêu cầu liên hệ
 *     tags: [Liên hệ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [realestate_id, name, phone]
 *             properties:
 *               realestate_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Gửi thành công
 */
router.post('/', guiLienHe);

/**
 * @swagger
 * /api/contacts:
 *   get:
 *     summary: Lấy danh sách yêu cầu liên hệ (employee/admin)
 *     tags: [Liên hệ]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, contacted, closed]
 *     responses:
 *       200:
 *         description: Danh sách liên hệ
 */
router.get('/', xacThucToken, phanQuyen('employee', 'admin'), layDanhSachLienHe);

/**
 * @swagger
 * /api/contacts/{id}:
 *   patch:
 *     summary: Cập nhật trạng thái liên hệ (employee/admin)
 *     tags: [Liên hệ]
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
 *                 enum: [pending, contacted, closed]
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 */
router.patch('/:id', xacThucToken, phanQuyen('employee', 'admin'), capNhatTrangThai);

module.exports = router;