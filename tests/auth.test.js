// Test API xác thực (TỰ TẠO)
const request = require("supertest");  //gửi request giả tới app
const app = require("../src/app"); //import app Express của mình

// Tạo email ngẫu nhiên để không bị trùng khi test nhiều lần
const testEmail = `test_${Date.now()}@gmail.com`;

// describe = nhóm các test lại (CÓ SẴN - Jest)
describe("API Xác thực", () => {
  // test 1: đăng ký thành công
  it("POST /api/auth/register - đăng ký thành công", async () => {
    const res = await request(app) // gửi request tới app
      .post("/api/auth/register") // gọi route đăng ký
      .send({
        // gửi body
        name: "Test User",
        email: testEmail,
        password: "123456",
        phone: "0901234567",
      });

    expect(res.statusCode).toBe(201); // So sánh: status phải = 201. Đúng PASS, sai → FAIL
  });

  // test 2: đăng ký trùng email
  it("POST /api/auth/register - trùng email → 400", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User 2",
      email: testEmail, // dùng lại email ở trên
      password: "123456",
      phone: "0901234568",
    });

    expect(res.statusCode).toBe(400);
  });

  // test 3: đăng nhập thành công
  let accessToken; // lưu token để dùng cho test sau
  it("POST /api/auth/login - đăng nhập thành công", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: testEmail,
      password: "123456",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("accessToken"); // phải có accessToken
    accessToken = res.body.accessToken;
  });

  // test 4: đăng nhập sai mật khẩu
  it("POST /api/auth/login - sai mật khẩu → 401", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: testEmail,
      password: "sai_mat_khau",
    });

    expect(res.statusCode).toBe(401);
  });

  // test 5: xem danh sách tin đăng (public)
  it("GET /api/realestate - lấy danh sách tin đăng", async () => {
    const res = await request(app).get("/api/realestate");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("data"); // phải có trường data
  });

  // test 6: tạo tin đăng không có token → 401
  it("POST /api/realestate - không có token → 401", async () => {
    const res = await request(app)
      .post("/api/realestate")
      .send({ title: "Test" });

    expect(res.statusCode).toBe(401);
  });

  // test 7: tạo tin đăng có token nhưng thiếu field → 400/500
  it("POST /api/realestate - thiếu field bắt buộc", async () => {
    const res = await request(app)
      .post("/api/realestate")
      .set("Authorization", `Bearer ${accessToken}`) // gắn token
      .send({ title: "Test" }); // thiếu address

    expect(res.statusCode).not.toBe(201); // không được 201
  });

  // test 8: xem chi tiết tin đăng không tồn tại → 404
  it("GET /api/realestate/999999 - không tồn tại → 404", async () => {
    const res = await request(app).get("/api/realestate/999999");

    expect(res.statusCode).toBe(404);
  });

  // test 9: gửi liên hệ thiếu thông tin → 500
  it("POST /api/contacts - thiếu user_id → 500", async () => {
    const res = await request(app).post("/api/contacts").send({
      realestate_id: 1,
      name: "Người test",
      phone: "0909090909",
      email: "lienhe@test.com",
      message: "Tôi muốn hỏi về tin đăng",
    });

    expect(res.statusCode).toBe(500);
  });

  // test 10: xem danh sách liên hệ không có token → 401
  it("GET /api/contacts - không có token → 401", async () => {
    const res = await request(app).get("/api/contacts");

    expect(res.statusCode).toBe(401);
  });
});
