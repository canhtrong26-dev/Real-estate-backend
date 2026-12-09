// Cấu hình Swagger API Docs (TỰ TẠO)
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Sàn giao dịch bất động sản',
      version: '1.0.0',
      description: 'Tài liệu API cho dự án sàn giao dịch bất động sản',
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Server phát triển' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;