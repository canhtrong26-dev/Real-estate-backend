// Controller quản lý ảnh bất động sản (TỰ TẠO)
const cloudinary = require('../config/cloudinary');
const { RealestateImage, Realestate } = require('../models');

// Upload nhiều ảnh cho 1 tin đăng
const uploadAnh = async (req, res) => {
  try {
    const { realestate_id } = req.body;

    // kiểm tra tin đăng tồn tại
    const tinDang = await Realestate.findByPk(realestate_id);
    if (!tinDang) {
      return res.status(404).json({ message: 'Không tìm thấy tin đăng' });
    }

    // kiểm tra có file không
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Chưa chọn ảnh để upload' });
    }

    const ketQua = [];

    // upload từng ảnh lên Cloudinary
    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];

      // upload buffer lên Cloudinary
      const uploaded = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: 'realestate' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(file.buffer);
      });

      // lưu thông tin ảnh vào DB
      const anh = await RealestateImage.create({
        realestate_id,
        image_url: uploaded.secure_url,
        public_id: uploaded.public_id,
        is_thumbnail: i === 0 ? 1 : 0, // ảnh đầu tiên là thumbnail
      });

      ketQua.push(anh);
    }

    res.status(201).json({ message: `Upload ${ketQua.length} ảnh thành công`, data: ketQua });
  } catch (error) {
    console.error('Lỗi upload ảnh:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Xóa ảnh
const xoaAnh = async (req, res) => {
  try {
    const anh = await RealestateImage.findByPk(req.params.id);
    if (!anh) {
      return res.status(404).json({ message: 'Không tìm thấy ảnh' });
    }

    // xóa trên Cloudinary
    await cloudinary.uploader.destroy(anh.public_id);

    // xóa trong DB
    await anh.destroy();

    res.json({ message: 'Xóa ảnh thành công' });
  } catch (error) {
    console.error('Lỗi xóa ảnh:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

module.exports = { uploadAnh, xoaAnh };