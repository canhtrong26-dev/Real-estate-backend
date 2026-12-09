// Routes quản lý user - chỉ admin (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { layDanhSachUser, xemChiTietUser, capNhatUser, xoaUser } = require('../controllers/userController');
const { xacThucToken, phanQuyen } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Lấy danh sách user (admin)
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Tìm theo tên hoặc email
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum: [customer, employee, admin]
 *     responses:
 *       200:
 *         description: Danh sách user
 */
router.get('/', xacThucToken, phanQuyen('admin'), layDanhSachUser);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Xem chi tiết user (admin)
 *     tags: [User]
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
 *         description: Chi tiết user
 */
router.get('/:id', xacThucToken, phanQuyen('admin'), xemChiTietUser);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Cập nhật user - đổi role, khóa tài khoản (admin)
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [customer, employee, admin]
 *               is_active:
 *                 type: integer
 *                 enum: [0, 1]
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 */
router.put('/:id', xacThucToken, phanQuyen('admin'), capNhatUser);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Khóa tài khoản user (admin)
 *     tags: [User]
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
 *         description: Đã khóa tài khoản
 */
router.delete('/:id', xacThucToken, phanQuyen('admin'), xoaUser);

module.exports = router;