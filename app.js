require("./db/connect");
const express = require("express");
const app = express();
const tasks = require("./routes/tasks");

app.use(express.static("./public"));
app.use(express.json());

// routes
app.use("/api/v1/tasks", tasks);

const PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
