var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const mongoose = require('mongoose');

var authRouter = require('./routes/auth');
var usersRouter = require('./routes/users');
var chatRouter = require('./routes/chat');
var messageRouter = require('./routes/message');

var app = express();

mongoose.connect('mongodb://127.0.0.1:27017/web');
app.use(cors());
//socket
const server = require('http').createServer(app);
const io = require('socket.io')(server, {
  cors: {
    origin: 'http://localhost:4200',
  }
});
io.on('connection', (s) => {
  console.log("c")
  s.on('disconnect', () => {
    console.log("d")
  });
});
server.listen(3001);
//socket
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', authRouter);
app.use('/users', usersRouter);
app.use('/chat', chatRouter);
app.use('/message', messageRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.send('error');
});

module.exports = app;
