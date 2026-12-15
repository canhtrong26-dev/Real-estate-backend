// Controller quản lý dự án bất động sản 
const {
  Project,
  Province,
  District,
  Ward,
  Street,
  Investor,
  ConstructionContractor,
  DesignUnit,
  MasterLayout,
  Realestate,
  Utility,
  RegionLink,
} = require('../models');



// Lấy danh sách dự án có phân trang (TỰ TẠO)
const layDanhSach = async (req, res) => {
  try {
    const { page = 1, limit = 9 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows } = await Project.findAndCountAll({
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['id', 'DESC']], // dự án mới trước
      include: [
        { model: Province, as: 'province' }, // kèm thông tin tỉnh
        { model: District, as: 'district' }, // kèm thông tin huyện
        { model: Investor, as: 'investorInfo' }, // kèm chủ đầu tư
      ],
    });

    return res.json({
      message: 'Lấy danh sách dự án thành công',
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error('Lỗi lấy danh sách dự án:', error.message);
    return res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};


// Xem chi tiết 1 dự án kèm quan hệ (TỰ TẠO)
const xemChiTiet = async (req, res) => {
  try {
    const duAn = await Project.findByPk(req.params.id, {
      include: [
        { model: Province, as: 'province' },
        { model: District, as: 'district' },
        { model: Ward, as: 'ward' },
        { model: Street, as: 'street' },
        { model: Investor, as: 'investorInfo' }, // chủ đầu tư
        { model: ConstructionContractor, as: 'contractor' }, // nhà thầu
        { model: DesignUnit, as: 'designer' }, // đơn vị thiết kế
        { model: MasterLayout, as: 'layouts' }, // mặt bằng điển hình
        {
          model: Realestate,
          as: 'listings', // các BĐS thuộc dự án
          where: { status: 'approved' },  // chỉ lấy tin đăng đã được admin duyệt, bỏ qua tin pending/rejected
          required: false, // vẫn hiện dự án dù chưa có tin nào duyệt
        },
      ],
    });

    if (!duAn) {
      return res.status(404).json({ message: 'Không tìm thấy dự án' });
    }

    // Tách chuỗi id tiện ích "1,3,5" rồi lấy tên
    let tienIch = [];
    if (duAn.utilities) {
      const ids = duAn.utilities.split(',').map((s) => s.trim()).filter(Boolean);
      tienIch = await Utility.findAll({ where: { id: ids } });
    }

    // Tách chuỗi id liên kết vùng rồi lấy tên
    let lienKetVung = [];
    if (duAn.region_link) {
      const ids = duAn.region_link.split(',').map((s) => s.trim()).filter(Boolean);
      lienKetVung = await RegionLink.findAll({ where: { id: ids } });
    }

    return res.json({
      message: 'Lấy chi tiết dự án thành công',
      data: { duAn, tienIch, lienKetVung },
    });
  } catch (error) {
    console.error('Lỗi xem chi tiết dự án:', error.message);
    return res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

module.exports = { layDanhSach, xemChiTiet };
