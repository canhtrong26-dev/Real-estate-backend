// Script thêm dữ liệu mẫu cho favorites và contact_requests
// Chạy: node scripts/seedData.js

const sequelize = require("../src/config/database"); // Kết nối DB (CÓ SẴN)
const Favorite = require("../src/models/Favorite"); // Model favorites (TỰ TẠO)
const ContactRequest = require("../src/models/ContactRequest"); // Model contact_requests (TỰ TẠO)

// Gắn user_id cho một số tin đăng (TỰ TẠO)
const ganUserId = async () => {
  console.log("Dang gan user_id cho tin dang...");

  // Gắn 20 tin cho user_id = 1 (admin)
  await sequelize.query(
    `UPDATE realestate SET user_id = 1 WHERE user_id IS NULL ORDER BY id LIMIT 20`,
  );

  // Gắn 20 tin cho user_id = 2 (customer - đã có 1 tin)
  await sequelize.query(
    `UPDATE realestate SET user_id = 2 WHERE user_id IS NULL ORDER BY id LIMIT 20`,
  );

  // Gắn 15 tin cho user_id = 4 (customer)
  await sequelize.query(
    `UPDATE realestate SET user_id = 4 WHERE user_id IS NULL ORDER BY id LIMIT 15`,
  );

  // Gắn 15 tin cho user_id = 5 (customer)
  await sequelize.query(
    `UPDATE realestate SET user_id = 5 WHERE user_id IS NULL ORDER BY id LIMIT 15`,
  );

  // Gắn 10 tin cho user_id = 8 (admin - VO TRONG CANH)
  await sequelize.query(
    `UPDATE realestate SET user_id = 8 WHERE user_id IS NULL ORDER BY id LIMIT 10`,
  );

  console.log("Da gan user_id xong!");
};

// Thêm dữ liệu mẫu bảng favorites (TỰ TẠO)
const seedFavorites = async () => {
  console.log("Dang them du lieu favorites...");

  // Lấy danh sách tin đăng đã có user_id
  const [rows] = await sequelize.query(
    `SELECT id, user_id FROM realestate WHERE user_id IS NOT NULL ORDER BY id LIMIT 80`,
  );

  // Lọc ra tin của từng user
  const tinUser1 = rows.filter((r) => r.user_id === 1);
  const tinUser2 = rows.filter((r) => r.user_id === 2);
  const tinUser4 = rows.filter((r) => r.user_id === 4);

  // Tạo mảng dữ liệu yêu thích
  const favorites = [];

  // User 2 yêu thích 5 tin của user 1
  for (let i = 0; i < 5; i++) {
    favorites.push({
      user_id: 2,
      realestate_id: tinUser1[i].id,
      created_at: new Date(2024, 10, 1 + i),
    });
  }

  // User 4 yêu thích 3 tin của user 2
  for (let i = 0; i < 3; i++) {
    favorites.push({
      user_id: 4,
      realestate_id: tinUser2[i].id,
      created_at: new Date(2024, 10, 5 + i),
    });
  }

  // User 5 yêu thích 3 tin của user 1
  for (let i = 0; i < 3; i++) {
    favorites.push({
      user_id: 5,
      realestate_id: tinUser1[i].id,
      created_at: new Date(2024, 10, 10 + i),
    });
  }

  // Admin (user 8) yêu thích 4 tin của user 4
  for (let i = 0; i < 4; i++) {
    favorites.push({
      user_id: 8,
      realestate_id: tinUser4[i].id,
      created_at: new Date(2024, 10, 15 + i),
    });
  }

  // Lưu vào database
  await Favorite.bulkCreate(favorites);
  console.log(`Da them ${favorites.length} favorites!`);
};

// Thêm dữ liệu mẫu bảng contact_requests (TỰ TẠO)
const seedContactRequests = async () => {
  console.log("Dang them du lieu contact_requests...");

  // Lấy danh sách tin đăng đã có user_id
  const [rows] = await sequelize.query(
    `SELECT id, user_id FROM realestate WHERE user_id IS NOT NULL ORDER BY id LIMIT 80`,
  );

  // Lọc ra tin của từng user để khách gửi liên hệ vào
  const tinUser1 = rows.filter((r) => r.user_id === 1);
  const tinUser2 = rows.filter((r) => r.user_id === 2);
  const tinUser8 = rows.filter((r) => r.user_id === 8);

  // Danh sách yêu cầu liên hệ mẫu (đủ 3 trạng thái: pending / contacted / closed)
  const contacts = [
    {
      user_id: 2,
      realestate_id: tinUser1[0].id,
      name: "Nguyen Van A",
      phone: "0901234567",
      email: "nguyenvana@gmail.com",
      message: "Toi muon xem nha vao cuoi tuan nay. Vui long lien he lai.",
      status: "pending",
      created_at: new Date(2024, 10, 5),
    },
    {
      user_id: 4,
      realestate_id: tinUser1[1].id,
      name: "Tran Thi B",
      phone: "0912345678",
      email: "tranthib@gmail.com",
      message: "Cho toi hoi gia co thuong luong khong?",
      status: "contacted",
      created_at: new Date(2024, 10, 8),
    },
    {
      user_id: 5,
      realestate_id: tinUser1[2].id,
      name: "Le Van C",
      phone: "0923456789",
      email: null,
      message: "Toi quan tam den bat dong san nay. Lien he so dien thoai.",
      status: "pending",
      created_at: new Date(2024, 10, 10),
    },
    {
      user_id: 5,
      realestate_id: tinUser2[0].id,
      name: "Pham Van D",
      phone: "0934567890",
      email: "phamvand@gmail.com",
      message: "Can ho nay con khong? Toi muon dat coc.",
      status: "closed",
      created_at: new Date(2024, 9, 20),
    },
    {
      user_id: 8,
      realestate_id: tinUser2[1].id,
      name: "Vo Trong Canh",
      phone: "0945678901",
      email: "admin@bds.com",
      message: "Admin kiem tra tin dang nay.",
      status: "contacted",
      created_at: new Date(2024, 10, 1),
    },
    {
      user_id: 2,
      realestate_id: tinUser8[0].id,
      name: "Hoang Van E",
      phone: "0956789012",
      email: "hoangvane@gmail.com",
      message: "Cho toi biet dia chi cu the cua bat dong san.",
      status: "pending",
      created_at: new Date(2024, 10, 12),
    },
    {
      user_id: 4,
      realestate_id: tinUser8[1].id,
      name: "Nguyen Thi F",
      phone: "0967890123",
      email: null,
      message: "Toi muon mua nha khu vuc nay. Co the xem vao thu 7?",
      status: "pending",
      created_at: new Date(2024, 10, 14),
    },
    {
      user_id: 4,
      realestate_id: tinUser1[3].id,
      name: "Dao Van G",
      phone: "0978901234",
      email: "daovang@gmail.com",
      message: "Phong nay co noi that day du khong?",
      status: "pending",
      created_at: new Date(2024, 10, 18),
    },
    {
      user_id: 5,
      realestate_id: tinUser8[2].id,
      name: "Bui Thi H",
      phone: "0989012345",
      email: "buithih@gmail.com",
      message: "Gia thue hang thang la bao nhieu?",
      status: "contacted",
      created_at: new Date(2024, 10, 20),
    },
    {
      user_id: 2,
      realestate_id: tinUser1[4].id,
      name: "Ly Van K",
      phone: "0990123456",
      email: "lyvank@gmail.com",
      message: "Bat dong san nay co so do chua?",
      status: "pending",
      created_at: new Date(2024, 10, 22),
    },
  ];

  // Lưu vào database
  await ContactRequest.bulkCreate(contacts);
  console.log(`Da them ${contacts.length} contact_requests!`);
};

// Hàm chính - chạy lần lượt các bước (TỰ TẠO)
const main = async () => {
  try {
    // Kiểm tra kết nối database
    await sequelize.authenticate();
    console.log("Ket noi database thanh cong!");

    // Bước 1: Gắn user_id cho tin đăng
    await ganUserId();

    // Bước 2: Thêm favorites
    await seedFavorites();

    // Bước 3: Thêm contact_requests
    await seedContactRequests();

    console.log("\n=== SEED DATA HOAN TAT ===");
    process.exit(0); // Thoát với mã 0 (thành công)
  } catch (error) {
    console.error("Loi:", error.message);
    process.exit(1); // Thoát với mã 1 (lỗi)
  }
};

main();
