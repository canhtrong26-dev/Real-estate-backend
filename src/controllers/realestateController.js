// Controller quản lý tin đăng bất động sản (TỰ TẠO)
const { Op } = require("sequelize");
const {
  Realestate,
  User,
  RealestateImage,
  Province,
  District,
  Ward,
  Street,
  Project,
} = require("../models");
const removeDiacritics = require("../utils/removeDiacritics");

// Tạo tin đăng mới
const taoTinDang = async (req, res) => {
  try {
    const data = req.body;
    data.user_id = req.user.id;

    // tạo tiêu đề không dấu để tìm kiếm
    if (data.title) {
      data.title_unsigned = removeDiacritics(data.title);
    }

    const tinDang = await Realestate.create(data);
    res.status(201).json({ message: "Tạo tin đăng thành công", data: tinDang });
  } catch (error) {
    console.error("Lỗi tạo tin đăng:", error.message);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Lấy danh sách tin đăng (có phân trang + tìm kiếm)
const layDanhSach = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      province_id,
      district_id,
      wards_id,
      project_id,
    } = req.query;
    const offset = (page - 1) * limit;

    // điều kiện lọc — không lấy tin đã xóa mềm
    const where = { status: { [Op.ne]: "deleted" } };

    // tìm kiếm theo tiêu đề không dấu
    if (search) {
      const searchUnsigned = removeDiacritics(search);
      where.title_unsigned = { [Op.like]: `%${searchUnsigned}%` };
    }

    // lọc theo tỉnh/thành
    if (province_id) where.province_id = province_id;

    // lọc theo quận/huyện
    if (district_id) where.district_id = district_id;

    // lọc theo xã/phường
    if (wards_id) where.wards_id = wards_id;

    // lọc theo dự án
    if (project_id) where.project_id = project_id;

    const { count, rows } = await Realestate.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["date_create", "DESC"]],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "phone", "avatar"],
        },
        { model: RealestateImage, as: "images" },
        { model: Province, as: "province" },
        { model: District, as: "district" },
      ],
    });

    res.json({
      message: "Lấy danh sách thành công",
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Lỗi lấy danh sách:", error.message);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Xem chi tiết 1 tin đăng
const xemChiTiet = async (req, res) => {
  try {
    const tinDang = await Realestate.findOne({
      where: { id: req.params.id, status: { [Op.ne]: "deleted" } },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "phone", "email", "avatar"],
        },
        { model: RealestateImage, as: "images" },
        { model: Province, as: "province" },
        { model: District, as: "district" },
        { model: Ward, as: "ward" },
        { model: Street, as: "street" },
        { model: Project, as: "project" },
      ],
    });

    if (!tinDang) {
      return res.status(404).json({ message: "Không tìm thấy tin đăng" });
    }

    res.json({ message: "Lấy chi tiết thành công", data: tinDang });
  } catch (error) {
    console.error("Lỗi xem chi tiết:", error.message);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Sửa tin đăng (chủ tin hoặc admin)
const suaTinDang = async (req, res) => {
  try {
    const tinDang = await Realestate.findOne({
      where: { id: req.params.id, status: { [Op.ne]: "deleted" } },
    });

    if (!tinDang) {
      return res.status(404).json({ message: "Không tìm thấy tin đăng" });
    }

    // kiểm tra quyền: chỉ chủ tin hoặc admin/employee
    if (tinDang.user_id !== req.user.id && req.user.role === "customer") {
      return res.status(403).json({ message: "Không có quyền sửa tin này" });
    }

    const data = req.body;

    // cập nhật tiêu đề không dấu nếu đổi tiêu đề
    if (data.title) {
      data.title_unsigned = removeDiacritics(data.title);
    }

    await tinDang.update(data);
    res.json({ message: "Cập nhật tin đăng thành công", data: tinDang });
  } catch (error) {
    console.error("Lỗi sửa tin đăng:", error.message);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Xóa mềm tin đăng (chủ tin hoặc admin)
const xoaTinDang = async (req, res) => {
  try {
    const tinDang = await Realestate.findOne({
      where: { id: req.params.id, status: { [Op.ne]: "deleted" } },
    });

    if (!tinDang) {
      return res.status(404).json({ message: "Không tìm thấy tin đăng" });
    }

    // kiểm tra quyền: chỉ chủ tin hoặc admin
    if (tinDang.user_id !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Không có quyền xóa tin này" });
    }

    await tinDang.update({ status: "deleted" });
    res.json({ message: "Xóa tin đăng thành công" });
  } catch (error) {
    console.error("Lỗi xóa tin đăng:", error.message);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Duyệt hoặc từ chối tin (employee/admin)
const duyetTinDang = async (req, res) => {
  try {
    const { status, reject_reason } = req.body;

    // chỉ cho phép approved hoặc rejected
    if (!["approved", "rejected"].includes(status)) {
      return res
        .status(400)
        .json({ message: "Trạng thái không hợp lệ (approved hoặc rejected)" });
    }

    const tinDang = await Realestate.findByPk(req.params.id);

    if (!tinDang) {
      return res.status(404).json({ message: "Không tìm thấy tin đăng" });
    }

    // nếu từ chối phải có lý do
    if (status === "rejected" && !reject_reason) {
      return res.status(400).json({ message: "Vui lòng nhập lý do từ chối" });
    }

    await tinDang.update({
      status,
      reject_reason: status === "rejected" ? reject_reason : null,
    });

    res.json({
      message: `Tin đăng đã được ${status === "approved" ? "duyệt" : "từ chối"}`,
      data: tinDang,
    });
  } catch (error) {
    console.error("Lỗi duyệt tin:", error.message);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

module.exports = {
  taoTinDang,
  layDanhSach,
  xemChiTiet,
  suaTinDang,
  xoaTinDang,
  duyetTinDang,
};
