import { Server } from "socket.io";

let connections = {};
let messages = {};
let timeOnline = {};

export const connectToSocket = (server) => {
  // cros origin error handling
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    socket.on("join-call", (path) => {
      if (!connections[path]) {
        connections[path] = [];
      }
      if (!messages[path]) {
        messages[path] = [];
      }
      connections[path].push(socket.id);
      timeOnline[socket.id] = new Date();

      connections[path].forEach((socketId) => {
        io.to(socketId).emit("user-joined", socket.id, connections[path]);
      });

      messages[path].forEach((message) => {
        io.to(socket.id).emit(
          "chat-message",
          message.data,
          message.sender,
          message["socket-id-sender"],
        );
      });
    });

    socket.on("signal", (toId, message) => {
      io.to(toId).emit("signal", socket.id, message);
    });

    socket.on("chat-message", (data, sender) => {
      const [machingRoom, found] = Object.entries(connections).reduce(
        ([room, isFound], [roomKey, roomValue]) => {
          if (!isFound && roomValue.includes(socket.id)) {
            return [roomKey, true];
          }
          return [room, isFound];
        },
        ["", false],
      );

      if (found === true) {
        if (messages[machingRoom] === undefined) {
          messages[machingRoom] = [];
          connections[machingRoom].forEach((element) => {
            io.to(element).emit("chat-message", data, sender, socket.id);
          });
        }
        messages[machingRoom].push({
          sender: sender,
          data: data,
          "socket-id-sender": socket.id,
        });
      }
    });

    socket.on("disconnect", () => {
      let diffTime = Math.abs(timeOnline[socket.id] - new Date());

      let key;

      for (const [k, v] of JSON.parse(
        JSON.stringify(Object.entries(connections)),
      )) {
        for (let a = 0; a < v.length; ++a) {
          if (v[a] === socket.id) {
            key = k;

            for (let i = 0; i < connections[key].length; ++i) {
              const socketId = connections[key][i];
              if (socketId !== socket.id) {
                io.to(connections[key][i]).emit("user-left", socket.id);
              }
            }

            let index = connections[key].indexOf(socket.id);
            connections[key].splice(index, 1);

            if (connections[key].length === 0) {
              delete connections[key];
            }
          }
        }
      }
    });
  });

  return io;
};
