const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('НОВЫЙ УЗЕЛ ПОДКЛЮЧЕН: ' + socket.id);

    // СЕРВЕР ПОЛУЧАЕТ СООБЩЕНИЕ И ШВЫРЯЕТ ЕГО ДРУГИМ
    socket.on('msg-to-server', (data) => {
        socket.broadcast.emit('msg-from-server', data); 
    });

    socket.on('disconnect', () => console.log('УЗЕЛ ОТКЛЮЧЕН'));
});

http.listen(3000, () => {
    console.log('СИСТЕМА ЗАПУЩЕНА: http://localhost:3000');
});
