// server.js - servidor mínimo com Express + Socket.io
const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// serve ficheiros estáticos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  console.log('Cliente conectado:', socket.id);

  socket.on('chat message', (msg) => {
    // difunde a mensagem a todos os clientes
    io.emit('chat message', { text: msg, timestamp: new Date().toISOString() });
  });

  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Servidor a correr em http://localhost:${PORT}`));
