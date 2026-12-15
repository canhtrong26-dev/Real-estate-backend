// File trung tâm Express - khai báo middleware và route (TỰ TẠO)
const express = require('express'); // CÓ SẴN - thư viện Express
const helmet = require('helmet'); // CÓ SẴN - bảo mật HTTP headers
const cors = require('cors'); // CÓ SẴN - cho phép frontend gọi API
const cookieParser = require('cookie-parser'); // CÓ SẴN - đọc cookie từ request
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const app = express(); // CÓ SẴN - tạo ứng dụng Express

// --- Middleware ---
app.use(helmet()); // Tự động thêm headers bảo mật
app.use(cors({
  origin: 'http://localhost:3000', // Chỉ cho frontend Next.js gọi
  credentials: true, // Cho phép gửi cookie kèm request
}));
app.use(express.json()); // Đọc body JSON từ request
app.use(cookieParser()); // Đọc cookie từ request
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


const authRoutes = require('./routes/authRoutes'); // TỰ TẠO
const realestateRoutes = require('./routes/realestateRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');
const contactRoutes = require('./routes/contactRoutes');
const imageRoutes = require('./routes/imageRoutes');
const userRoutes = require('./routes/userRoutes');
const addressRoutes = require('./routes/addressRoutes'); // route địa chỉ
const projectRoutes = require('./routes/projectRoutes'); // TỰ TẠO - route dự án

// --- Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/realestate', realestateRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/users', userRoutes);
app.use('/api/address', addressRoutes); // Gắn route địa chỉ với tiền tố /api/address
app.use('/api/projects', projectRoutes); // Gắn route dự án với tiền tố /api/projects

module.exports = app; 