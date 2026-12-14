// Model bảng realestate - thông tin bất động sản đăng bán
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Realestate = sequelize.define(
  "Realestate",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(2000), // Tiêu đề tin đăng
    },
    type: {
      type: DataTypes.INTEGER, // Loại BĐS: 0=Đất, 1=Nhà ở, 2=Căn hộ, 3=Văn phòng, 5=Phòng trọ
    },
    request: {
      type: DataTypes.INTEGER, // Nhu cầu: 0=Cần bán, 2=Cần mua, 3=Cho thuê, 4=Cần thuê
    },
    province_id: {
      type: DataTypes.INTEGER, // Mã tỉnh/thành
    },
    district_id: {
      type: DataTypes.INTEGER, // Mã quận/huyện
    },
    wards_id: {
      type: DataTypes.INTEGER, // Mã phường/xã
    },
    street_id: {
      type: DataTypes.INTEGER, // Mã đường/phố
    },
    project_id: {
      type: DataTypes.INTEGER, // Mã dự án (nếu BĐS thuộc dự án)
    },
    address: {
      type: DataTypes.STRING(2000), // Địa chỉ chi tiết
      allowNull: false,
    },
    customer_id: {
      type: DataTypes.INTEGER, // Mã người đăng tin
    },
    price: {
      type: DataTypes.BIGINT, // Giá bán hiện tại
    },
    price_min: {
      type: DataTypes.BIGINT, // Giá bán thấp nhất chấp nhận
    },
    price_time: {
      type: DataTypes.TINYINT, // Tốc độ muốn bán: bán nhanh hay bán chậm
    },
    date_create: {
      type: DataTypes.DATE, // Ngày đăng tin
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    acreage: {
      type: DataTypes.DECIMAL(12, 2), // Diện tích thông thuỷ (m2)
    },
    direction: {
      type: DataTypes.INTEGER, // Hướng nhà: 0=Tây Bắc, 1=Tây, 2=Bắc, 3=Đông, 4=Nam, 5=Tây Nam, 6=Đông Bắc, 7=Đông Nam
    },
    total_floors: {
      type: DataTypes.INTEGER, // Tổng số tầng của toà nhà
    },
    number_floors: {
      type: DataTypes.INTEGER, // Căn hộ nằm ở tầng số mấy
    },
    bath: {
      type: DataTypes.INTEGER, // Số nhà vệ sinh
    },
    apart_code: {
      type: DataTypes.STRING(10), // Mã căn hộ (VD: A17-01)
    },
    wall_area: {
      type: DataTypes.DECIMAL(12, 2), // Diện tích tim tường (m2)
    },
    bedroom: {
      type: DataTypes.TINYINT, // Số phòng ngủ
    },
    balcony: {
      type: DataTypes.TINYINT, // Số ban công / lô gia
    },
    landscape_view: {
      type: DataTypes.STRING(255), // Hướng nhìn cảnh quan (hồ bơi, công viên...)
    },
    apart_loca: {
      type: DataTypes.TINYINT, // Vị trí căn hộ: căn góc hay căn thường
    },
    apart_type: {
      type: DataTypes.TINYINT, // Phân khúc căn hộ: cao cấp, bình dân, văn phòng
    },
    furniture_type: {
      type: DataTypes.TINYINT, // Nội thất: 0=cơ bản, 1=đầy đủ, 3=chưa rõ
    },
    price_rent: {
      type: DataTypes.INTEGER, // Giá cho thuê
    },
    return_rate: {
      type: DataTypes.DOUBLE(3, 2), // Tỷ suất sinh lời khi cho thuê (%)
    },
    legal_doc: {
      type: DataTypes.INTEGER, // Giấy tờ pháp lý (sổ hồng, sổ đỏ...)
    },
    description: {
      type: DataTypes.STRING(2000), // Mô tả chi tiết BĐS
    },
    width_y: {
      type: DataTypes.INTEGER, // Chiều rộng mảnh đất (m)
    },
    long_x: {
      type: DataTypes.INTEGER, // Chiều dài mảnh đất (m)
    },
    street_house: {
      type: DataTypes.TINYINT, // Nhà mặt đường? 1=có, 0=không
    },
    FSBO: {
      type: DataTypes.TINYINT, // Chính chủ đăng tin? 1=chính chủ, 0=môi giới
    },
    view_num: {
      type: DataTypes.INTEGER, // Số lượt xem tin
    },
    create_by: {
      type: DataTypes.INTEGER, // Người tạo tin
    },
    update_by: {
      type: DataTypes.INTEGER, // Người sửa tin cuối cùng
    },
    shape: {
      type: DataTypes.STRING(200), // Hình dáng nhà (cân đối, nở hậu...)
    },
    distance2facade: {
      type: DataTypes.INTEGER, // Khoảng cách ra mặt tiền đường (m)
    },
    adjacent_facade_num: {
      type: DataTypes.INTEGER, // Số mặt tiền tiếp giáp
    },
    adjacent_road: {
      type: DataTypes.STRING(200), // Loại đường tiếp giáp (bê tông, nhựa...)
    },
    alley_min_width: {
      type: DataTypes.INTEGER, // Độ rộng hẻm nhỏ nhất (m)
    },
    adjacent_alley_min_width: {
      type: DataTypes.INTEGER, // Độ rộng hẻm tiếp giáp (m)
    },
    factor: {
      type: DataTypes.INTEGER, // Yếu tố khác (gần chợ, gần trường...)
    },
    structure: {
      type: DataTypes.STRING(2000), // Kết cấu nhà (tường gạch, sàn bê tông...)
    },
    DTSXD: {
      type: DataTypes.INTEGER, // Diện tích sàn xây dựng (m2)
    },
    CLCL: {
      type: DataTypes.INTEGER, // Chất lượng còn lại của nhà (%)
    },
    CTXD_price: {
      type: DataTypes.INTEGER, // Đơn giá công trình xây dựng (đồng/m2)
      defaultValue: 0,
    },
    CTXD_value: {
      type: DataTypes.INTEGER, // Tổng giá trị công trình xây dựng (đồng)
      defaultValue: 0,
    },
    photo: {
      type: DataTypes.STRING(2000), // Đường dẫn ảnh và video
      defaultValue: "",
    },
    _lat: {
      type: DataTypes.DOUBLE, // Vĩ độ
    },
    _lng: {
      type: DataTypes.DOUBLE, // Kinh độ
    },
    status: {
      type: DataTypes.ENUM("pending", "approved", "rejected", "deleted"), // Trạng thái: chờ duyệt / đã duyệt / từ chối
      allowNull: false,
      defaultValue: "pending",
    },
    reject_reason: {
      type: DataTypes.TEXT, // Lý do từ chối tin
      allowNull: true,
    },
    user_id: {
      type: DataTypes.INTEGER, // Mã tài khoản đăng tin (bảng users)
      allowNull: true,
    },
    title_unsigned: {
      type: DataTypes.STRING(2000), // Tiêu đề không dấu dùng cho tìm kiếm
      allowNull: true,
    },
  },
  {
    tableName: "realestate",
    timestamps: false,
  },
);

module.exports = Realestate;
