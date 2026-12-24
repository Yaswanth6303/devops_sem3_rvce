import express from "express";
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    msg: "Hello, World! + Updated Message",
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening in http://localhost:${PORT}/`);
});
