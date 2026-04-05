import express from 'express';

const app = express();
const PORT = 3000;
const WEB_APP_URL = "http://localhost:3000";

app.use(express.static('public'));

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
    console.log(`Для Telegram используй: ${WEB_APP_URL}`);
});