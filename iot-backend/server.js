require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let sensorData = {
  temperature: 0,
  humidity: 0,
  gas: 0,
  flame: 0,
};

io.on("connection", (socket) => {
  console.log("Client connected");

  socket.emit("sensor-data", sensorData);

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

app.post("/sensor", (req, res) => {

  sensorData = req.body;

  io.emit("sensor-data", sensorData);

  console.log(sensorData);

  res.json({
    message: "Data received",
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});