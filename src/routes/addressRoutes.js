// Routes dữ liệu địa chỉ: tỉnh, huyện, xã, đường (TỰ TẠO)
const express = require('express'); // CÓ SẴN - framework web
const router = express.Router(); // CÓ SẴN - tạo bộ định tuyến riêng
const {
  layDanhSachTinh,
  layDanhSachHuyen,
  layDanhSachXa,
  layDanhSachDuong,
} = require('../controllers/addressController'); // Nạp 4 hàm vừa tạo

/**
 * @swagger
 * /api/address/provinces:
 *   get:
 *     summary: Lấy danh sách tỉnh thành
 *     tags: [Địa chỉ]
 *     responses:
 *       200:
 *         description: Danh sách tỉnh
 */
router.get('/provinces', layDanhSachTinh);

/**
 * @swagger
 * /api/address/districts:
 *   get:
 *     summary: Lấy danh sách huyện theo tỉnh
 *     tags: [Địa chỉ]
 *     parameters:
 *       - in: query
 *         name: province_id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách huyện
 */
router.get('/districts', layDanhSachHuyen);

/**
 * @swagger
 * /api/address/wards:
 *   get:
 *     summary: Lấy danh sách xã theo huyện
 *     tags: [Địa chỉ]
 *     parameters:
 *       - in: query
 *         name: district_id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách xã
 */
router.get('/wards', layDanhSachXa);

/**
 * @swagger
 * /api/address/streets:
 *   get:
 *     summary: Lấy danh sách đường theo huyện
 *     tags: [Địa chỉ]
 *     parameters:
 *       - in: query
 *         name: district_id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách đường
 */
router.get('/streets', layDanhSachDuong);

module.exports = router;