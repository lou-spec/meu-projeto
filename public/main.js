// main.js - cliente mínimo
const socket = io();
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value && input.value.trim();
  if (!text) return;
  socket.emit('chat message', text);
  input.value = '';
  input.focus();
});

socket.on('chat message', (msg) => {
  const li = document.createElement('li');
  const time = new Date(msg.timestamp).toLocaleTimeString();
  li.textContent = `${time} — ${msg.text}`;
  messages.appendChild(li);
  messages.scrollTop = messages.scrollHeight;
});
