const mongoose = require("mongoose");

// const connectionString =
//   process.env.MONGO_URI ||
//   process.env.MONGO_URL ||
//   "mongodb://127.0.0.1:27017/task-manager";

const connectDB = (url) => {
  return mongoose.connect(url, {
    serverSelectionTimeoutMS: 10000,
    family: 4,
  });
};

module.exports = connectDB;
