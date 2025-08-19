const { Server } = require("socket.io");

// Create Socket.io server on port 8000
const io = new Server(8000, {
  cors: {
    origin: "http://127.0.0.1:5500", // Change if your client runs elsewhere
    methods: ["GET", "POST"]
  }
});

const users = {}; // Track connected users

io.on('connection', socket => {
  console.log(`New connection: ${socket.id}`);

  // When a new user joins
  socket.on('new-user-joined', name => {
    console.log(`New user joined: ${name}`);
    users[socket.id] = name;
    // Notify all other users
    socket.broadcast.emit('user-joined', name);
  });

  // When a user sends a message
  socket.on('send', message => {
    const userName = users[socket.id];
    if(userName) {
      socket.broadcast.emit('receive', {
        message: message,
        name: userName
      });
    }
  });

  // When a user disconnects
  socket.on('disconnect', () => {
    const userName = users[socket.id];
    if(userName) {
      console.log(`User left: ${userName}`);
      socket.broadcast.emit('user-left', userName);
      delete users[socket.id];
    }
  });
});
