// server.js
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

let currentColor = '#ffffff';
app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.emit('updateColor', currentColor);
  socket.on('changeColor', (color) => {
    currentColor = color;
    io.emit('updateColor', color);
  });
  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});
http.listen(3000, () => {
  console.log('✅ Server running at http://localhost:3000');
});
