require('dotenv').config(); // Load biến môi trường từ file .env
const app = require('./src/app');

// Lấy PORT từ .env, nếu không có thì mặc định là 5000
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend đang chạy tại http://localhost:${PORT}`);
});