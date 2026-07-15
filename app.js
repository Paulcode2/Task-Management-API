const connectDB = require("./db/connect");
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const tasks = require("./routes/tasks");
require("dotenv").config();

app.use(express.static("./public"));
app.use(express.json());

// routes
app.use("/api/v1/tasks", tasks);

const PORT = 8000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log("Connected to database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB Connection Error:");
    console.error(error);
    console.error(error.message);
  }
};
// console.log(process.env.MONGO_URI);
// console.log("URI loaded:", process.env.MONGO_URI ? "yes" : "NO - undefined");
start();
