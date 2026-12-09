// Hàm bỏ dấu tiếng Việt để tìm kiếm không dấu (TỰ TẠO)
function removeDiacritics(str) {
  if (!str) return '';
  return str
    .normalize('NFD') // CÓ SẴN - tách ký tự gốc và dấu ra riêng
    .replace(/[\u0300-\u036f]/g, '') // Xoá toàn bộ dấu
    .replace(/đ/g, 'd') // Thay đ → d
    .replace(/Đ/g, 'D'); // Thay Đ → D
}

module.exports = removeDiacritics;