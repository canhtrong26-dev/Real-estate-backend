// Controller xử lý đăng ký và đăng nhập (TỰ TẠO)
const bcrypt = require("bcrypt"); // CÓ SẴN - mã hoá mật khẩu
const jwt = require("jsonwebtoken"); // CÓ SẴN - tạo token đăng nhập
const { User } = require("../models"); // TỰ TẠO - model User
const { dangKySchema, dangNhapSchema } = require("../validators/authValidator"); //luật kiểm tra đăng ký

//đăng kí
const dangKy = async (req, res) => {
  try {
    // Kiểm tra dữ liệu theo luật, sai thì dừng luôn
    const kq = dangKySchema.safeParse(req.body);
    if (!kq.success) {
      // có lỗi thì trả 400
      return res.status(400).json({ message: kq.error.issues[0].message }); //Lấy câu báo lỗi đầu tiên
    }

    const { name, email, phone, password } = kq.data;

    // Kiểm tra email đã tồn tại chưa
    const daTonTai = await User.findOne({ where: { email } });
    if (daTonTai) {
      return res.status(400).json({ message: "Email đã được sử dụng" });
    }

    // Mã hoá mật khẩu
    const matKhauHash = await bcrypt.hash(password, 10);


    

    // Tạo tài khoản mới
    const userMoi = await User.create({
      name,
      email,
      phone,
      password: matKhauHash,
      role: "customer",
    });

    res.status(201).json({
      message: "Đăng ký thành công",
      user: {
        id: userMoi.id,
        name: userMoi.name,
        email: userMoi.email,
        role: userMoi.role,
      },
    });
  } catch (error) {
    console.error("Lỗi đăng ký:", error.message);
    res.status(500).json({ message: "Lỗi server" });
  }
};

//ĐĂNG NHẬP
const dangNhap = async (req, res) => {
  try {
    // Kiểm tra dữ liệu theo luật, sai thì dừng luôn
    const kq = dangNhapSchema.safeParse(req.body);
    if (!kq.success) {
      return res.status(400).json({ message: kq.error.issues[0].message }); //Lấy câu báo lỗi đầu tiên
    }

    const { email, password } = kq.data;

    // Tìm user theo email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Email hoặc mật khẩu sai" });
    }

    // Kiểm tra tài khoản bị khoá
    if (!user.is_active) {
      return res.status(403).json({ message: "Tài khoản đã bị khoá" });
    }

    // So sánh mật khẩu
    const khopMatKhau = await bcrypt.compare(password, user.password);
    if (!khopMatKhau) {
      return res.status(401).json({ message: "Email hoặc mật khẩu sai" });
    }

    // Tạo access token
    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    // Tạo refresh token
    const refreshToken = jwt.sign(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN },
    );

    // Lưu refresh token vào DB
    await user.update({ refresh_token: refreshToken });

    // Gửi refresh token qua cookie httpOnly
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true, //js không đọc được
      secure: false, // true khi deploy HTTPS
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 ngày tính bằng mili giây
    });

    res.json({
      message: "Đăng nhập thành công",
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Lỗi đăng nhập:", error.message);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// LÀM MỚI TOKEN
const lamMoiToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken; //lấy cookie từ request

    if (!token) {
      return res.status(401).json({ message: "Không tìm thấy refresh token" });
    }

    // Xác thực refresh token
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

    const user = await User.findByPk(decoded.id);
    if (!user || !user.is_active || user.refresh_token !== token) {
      return res.status(403).json({ message: "Token không hợp lệ" });
    }

    // Tạo access token mới
    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );
    // Tạo refresh token mới (xoay vòng), token cũ hết hiệu lực
    const refreshTokenMoi = jwt.sign(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN },
    );

    //lưu vào DB
    await user.update({ refresh_token: refreshTokenMoi });

    // Lưu vào cookie httpOnly
    res.cookie("refreshToken", refreshTokenMoi, {
      httpOnly: true,
      secure: false, // true khi deploy HTTPS
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ accessToken });
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Refresh token không hợp lệ hoặc hết hạn" });
  }
};

const dangXuat = async (req, res) => {
  try {
    // Xoá refresh token trong DB
    await User.update({ refresh_token: null }, { where: { id: req.user.id } });

    res.clearCookie("refreshToken");
    res.json({ message: "Đăng xuất thành công" });
  } catch (error) {
    console.error("Lỗi đăng xuất:", error.message);
    res.status(500).json({ message: "Lỗi server" });
  }
};
module.exports = { dangKy, dangNhap, lamMoiToken, dangXuat };
