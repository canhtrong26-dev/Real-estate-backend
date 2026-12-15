// Routes quản lý dự án (TỰ TẠO)
const express = require('express'); // CÓ SẴN
const router = express.Router(); // CÓ SẴN
const { layDanhSach, xemChiTiet } = require('../controllers/projectController');

/**
 * @swagger
 * /api/projects:
 *   get:
 *     summary: Lấy danh sách dự án
 *     tags: [Dự án]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách dự án
 */
router.get('/', layDanhSach);

/**
 * @swagger
 * /api/projects/{id}:
 *   get:
 *     summary: Xem chi tiết dự án
 *     tags: [Dự án]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Chi tiết dự án
 *       404:
 *         description: Không tìm thấy dự án
 */
router.get('/:id', xemChiTiet);

module.exports = router;