const getAllTasks = (req, res) => {
  res.send("Welcome");
};

const createAllTasks = (req, res) => {
  res.json(req.body);
};
const getTask = (req, res) => {
  res.json({ id: req.params.id });
};
const updateTask = (req, res) => {
  res.send("Updated Task");
};
const deleteTask = (req, res) => {
  res.send("Deleted Task ");
};

module.exports = {
  getAllTasks,
  getTask,
  updateTask,
  createAllTasks,
  deleteTask,
};
