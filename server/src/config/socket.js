let io;

export const initSocket = (server, corsOrigin) => {
  return import("socket.io").then(({ Server }) => {
    io = new Server(server, {
      cors: {
        origin: corsOrigin,
        credentials: true
      }
    });

    io.on("connection", (socket) => {
      socket.on("execution:subscribe", (executionId) => {
        socket.join(`execution:${executionId}`);
      });

      socket.on("execution:unsubscribe", (executionId) => {
        socket.leave(`execution:${executionId}`);
      });
    });

    return io;
  });
};

export const getIo = () => io;
