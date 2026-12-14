// Controller xử lý dữ liệu địa chỉ: tỉnh, huyện, xã, đường (TỰ TẠO)
const Province = require('../models/Province'); // Model tỉnh (TỰ TẠO)
const District = require('../models/District'); // Model huyện (TỰ TẠO)
const Ward = require('../models/Ward'); // Model xã/phường (TỰ TẠO)
const Street = require('../models/Street'); // Model đường (TỰ TẠO)

// Lấy danh sách tất cả tỉnh/thành (TỰ TẠO)
const layDanhSachTinh = async (req, res) => {
  try {
    const danhSach = await Province.findAll({
      order: [['_name', 'ASC']], // Sắp xếp theo tên A-Z
    });
    return res.json({ message: 'Lấy danh sách tỉnh thành công', data: danhSach });
  } catch (error) {
    console.error('Lỗi lấy danh sách tỉnh:', error.message);
    return res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy danh sách huyện theo tỉnh (TỰ TẠO)
const layDanhSachHuyen = async (req, res) => {
  try {
    const { province_id } = req.query; // Lấy province_id từ query string trên URL
    const danhSach = await District.findAll({
      where: { _province_id: province_id }, // Chỉ lấy huyện thuộc tỉnh này
      order: [['_name', 'ASC']],
    });
    return res.json({ message: 'Lấy danh sách huyện thành công', data: danhSach });
  } catch (error) {
    console.error('Lỗi lấy danh sách huyện:', error.message);
    return res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy danh sách xã/phường theo huyện (TỰ TẠO)
const layDanhSachXa = async (req, res) => {
  try {
    const { district_id } = req.query;
    const danhSach = await Ward.findAll({
      where: { _district_id: district_id }, // Chỉ lấy xã thuộc huyện này
      order: [['_name', 'ASC']],
    });
    return res.json({ message: 'Lấy danh sách xã thành công', data: danhSach });
  } catch (error) {
    console.error('Lỗi lấy danh sách xã:', error.message);
    return res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy danh sách đường theo huyện (TỰ TẠO)
const layDanhSachDuong = async (req, res) => {
  try {
    const { district_id } = req.query;
    const danhSach = await Street.findAll({
      where: { _district_id: district_id }, // Chỉ lấy đường thuộc huyện này
      order: [['_name', 'ASC']],
    });
    return res.json({ message: 'Lấy danh sách đường thành công', data: danhSach });
  } catch (error) {
    console.error('Lỗi lấy danh sách đường:', error.message);
    return res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  layDanhSachTinh,
  layDanhSachHuyen,
  layDanhSachXa,
  layDanhSachDuong,
};