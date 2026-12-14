// Controller quản lý yêu cầu liên hệ (TỰ TẠO)
const { ContactRequest, Realestate, User } = require('../models');

// Gửi yêu cầu liên hệ
const guiLienHe = async (req, res) => {
  try {
    const { realestate_id, name, phone, email, message } = req.body;

    // kiểm tra tin đăng có tồn tại không
    const tinDang = await Realestate.findByPk(realestate_id);
    if (!tinDang) {
      return res.status(404).json({ message: 'Không tìm thấy tin đăng' });
    }

    const data = { realestate_id, name, phone, email, message };

    // nếu đã đăng nhập thì gắn user_id
    if (req.user) {
      data.user_id = req.user.id;
    }

    const lienHe = await ContactRequest.create(data);
    res.status(201).json({ message: 'Gửi yêu cầu liên hệ thành công', data: lienHe });
  } catch (error) {
    console.error('Lỗi gửi liên hệ:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy danh sách liên hệ (employee/admin xem)
const layDanhSachLienHe = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (status) where.status = status;

    const { count, rows } = await ContactRequest.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['created_at', 'DESC']],
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Realestate, as: 'realestate', attributes: ['id', 'title', 'address'] },
      ],
    });

    res.json({
      message: 'Lấy danh sách liên hệ thành công',
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error('Lỗi lấy danh sách liên hệ:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Cập nhật trạng thái liên hệ (employee/admin)
const capNhatTrangThai = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ message: 'Trạng thái không hợp lệ (pending, contacted, closed)' });
    }

    const lienHe = await ContactRequest.findByPk(req.params.id);
    if (!lienHe) {
      return res.status(404).json({ message: 'Không tìm thấy yêu cầu liên hệ' });
    }

    await lienHe.update({ status });
    res.json({ message: 'Cập nhật trạng thái thành công', data: lienHe });
  } catch (error) {
    console.error('Lỗi cập nhật trạng thái:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};



// Xóa yêu cầu liên hệ (admin)
const xoaLienHe = async (req, res) => {
  try {
    const lienHe = await ContactRequest.findByPk(req.params.id);
    if (!lienHe) {
      return res.status(404).json({ message: 'Không tìm thấy yêu cầu liên hệ' });
    }

    await lienHe.destroy();
    res.json({ message: 'Xóa yêu cầu liên hệ thành công' });
  } catch (error) {
    console.error('Lỗi xóa yêu cầu liên hệ:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};


module.exports = { guiLienHe, layDanhSachLienHe, capNhatTrangThai, xoaLienHe };
