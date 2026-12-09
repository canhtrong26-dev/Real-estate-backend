// Controller quản lý tài khoản user - dành cho admin (TỰ TẠO)
const { User } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách user
const layDanhSachUser = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, role } = req.query;
    const offset = (page - 1) * limit;

    const where = {};

    // tìm theo tên hoặc email
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    // lọc theo role
    if (role) where.role = role;

    const { count, rows } = await User.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      attributes: { exclude: ['password', 'refresh_token'] },
      order: [['created_at', 'DESC']],
    });

    res.json({
      message: 'Lấy danh sách user thành công',
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error('Lỗi lấy danh sách user:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Xem chi tiết user
const xemChiTietUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password', 'refresh_token'] },
    });

    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    res.json({ message: 'Lấy chi tiết user thành công', data: user });
  } catch (error) {
    console.error('Lỗi xem chi tiết user:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Cập nhật user (đổi role, khóa/mở tài khoản)
const capNhatUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    const { role, is_active } = req.body;
    const data = {};

    if (role) data.role = role;
    if (is_active !== undefined) data.is_active = is_active;

    await user.update(data);

    // trả về không kèm password
    const ketQua = user.toJSON();
    delete ketQua.password;
    delete ketQua.refresh_token;

    res.json({ message: 'Cập nhật user thành công', data: ketQua });
  } catch (error) {
    console.error('Lỗi cập nhật user:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Xóa user
const xoaUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    // khóa tài khoản thay vì xóa thật
    await user.update({ is_active: 0 });

    res.json({ message: 'Đã khóa tài khoản user' });
  } catch (error) {
    console.error('Lỗi xóa user:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

module.exports = { layDanhSachUser, xemChiTietUser, capNhatUser, xoaUser };