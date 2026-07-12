const mongoose = require("mongoose");

const connectionString =
  "mongodb+srv://levy:Levites19...@kenkeputa.pukkvqk.mongodb.net/store";

mongoose
  .connect(connectionString)
  .then(() => console.log("COnnected to the DB"))
  .catch((err) => {
    console.log(err);
  });
