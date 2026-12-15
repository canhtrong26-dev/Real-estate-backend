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
      type,
      request,
      price_min,
      price_max,
      sort,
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

    // lọc theo loại bất động sản (0 đất, 1 nhà ở, 2 căn hộ, 3 văn phòng, 5 phòng trọ)
    if (type) where.type = type;

    // lọc theo nhu cầu (0 cần bán, 2 cần mua, 3 cho thuê, 4 cần thuê)
    if (request) where.request = request;

    // lọc theo khoảng giá
    if (price_min || price_max) {
      where.price = {};
      if (price_min) where.price[Op.gte] = price_min; // lớn hơn hoặc bằng giá tối thiểu
      if (price_max) where.price[Op.lte] = price_max; // nhỏ hơn hoặc bằng giá tối đa
    }

    // Xác định cách sắp xếp 
    let thuTu = [["date_create", "DESC"]]; // mặc định: mới nhất trước
    if (sort === "price_asc") thuTu = [["price", "ASC"]]; // giá tăng dần
    if (sort === "price_desc") thuTu = [["price", "DESC"]]; // giá giảm dần
    if (sort === "acreage_desc") thuTu = [["acreage", "DESC"]]; // diện tích lớn trước

    const { count, rows } = await Realestate.findAndCountAll({//đếm tổng(count) + lấy danh sách(rows) theo điều kiện lọc, phân trang, sắp xếp
      where,  // điều kiện lọc
      limit: parseInt(limit), // số lượng tin mỗi trang
      offset: parseInt(offset), // vị trí bắt đầu lấy tin
      order: thuTu, // cách sắp xếp
      include: [ // lấy thông tin user, hình ảnh, tỉnh, huyện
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
