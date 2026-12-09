// Controller quản lý danh sách yêu thích 
const { Favorite, Realestate, RealestateImage } = require('../models');

// Thêm vào yêu thích
const themYeuThich = async (req, res) => {
  try {
    const { realestate_id } = req.body;
    const user_id = req.user.id;

    // kiểm tra đã yêu thích chưa
    const daCoSan = await Favorite.findOne({ where: { user_id, realestate_id } });
    if (daCoSan) {
      return res.status(400).json({ message: 'Đã có trong danh sách yêu thích' });
    }

    // kiểm tra tin đăng có tồn tại không
    const tinDang = await Realestate.findByPk(realestate_id);
    if (!tinDang) {
      return res.status(404).json({ message: 'Không tìm thấy tin đăng' });
    }

    const yeuThich = await Favorite.create({ user_id, realestate_id });
    res.status(201).json({ message: 'Đã thêm vào yêu thích', data: yeuThich });
  } catch (error) {
    console.error('Lỗi thêm yêu thích:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Xóa khỏi yêu thích
const xoaYeuThich = async (req, res) => {
  try {
    const result = await Favorite.destroy({
      where: { id: req.params.id, user_id: req.user.id },
    });

    if (!result) {
      return res.status(404).json({ message: 'Không tìm thấy trong yêu thích' });
    }

    res.json({ message: 'Đã xóa khỏi yêu thích' });
  } catch (error) {
    console.error('Lỗi xóa yêu thích:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy danh sách yêu thích của user
const layDanhSachYeuThich = async (req, res) => {
  try {
    const danhSach = await Favorite.findAll({       //tìm tất cả bản ghi trong bảng favorites
      where: { user_id: req.user.id },
      include: [        //join các bảng liên quan 
        {
          model: Realestate,
          as: 'realestate',
          include: [{ model: RealestateImage, as: 'images' }],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    res.json({ message: 'Lấy danh sách yêu thích thành công', data: danhSach });
  } catch (error) {
    console.error('Lỗi lấy yêu thích:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

module.exports = { themYeuThich, xoaYeuThich, layDanhSachYeuThich };