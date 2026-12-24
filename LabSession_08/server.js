const http = require("http");

const PORT = 3000;

const server = http.createServer((_req, res) => {
  res.end("Hello from NodeJS inside k8s");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is listening in http://localhost:${PORT}`);
});
