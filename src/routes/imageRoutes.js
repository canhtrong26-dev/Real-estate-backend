// Routes quản lý ảnh bất động sản (TỰ TẠO)
const express = require('express');
const router = express.Router();
const { uploadAnh, xoaAnh } = require('../controllers/imageController');
const { xacThucToken } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');

/**
 * @swagger
 * /api/images:
 *   post:
 *     summary: Upload ảnh cho tin đăng (tối đa 10 ảnh)
 *     tags: [Ảnh]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [realestate_id, images]
 *             properties:
 *               realestate_id:
 *                 type: integer
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Upload thành công
 */
router.post('/', xacThucToken, upload.array('images', 10), uploadAnh);

/**
 * @swagger
 * /api/images/{id}:
 *   delete:
 *     summary: Xóa ảnh
 *     tags: [Ảnh]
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
router.delete('/:id', xacThucToken, xoaAnh);

module.exports = router;