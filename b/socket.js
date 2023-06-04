const jwt = require('jsonwebtoken');
const { getUserId, key } = require('./controllers/authController');
const server = require('http').createServer();
const io = require('socket.io')(server, {
  cors: {
    origin: 'http://localhost:4200',
  }
});
io.on('connection', (socket) => {
  try {
    jwt.verify(socket.handshake.headers.auth, key);
    socket.join(getUserId(socket.handshake.headers.auth));
  } catch (error) {
  }
  socket.on('disconnect', () => {
    console.log("d")
  });
});
function start(){
    server.listen(3001);
}
function send(to,message){
    io.to(to).emit('message',message);
}
function sendUp(){
    io.emit('up');
}
exports.start = start;
exports.send = send;
exports.sendUp = sendUp;