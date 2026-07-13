const Task = require("../models/Task");

const getAllTasks = (req, res) => {
  res.send("Welcome");
};

const createAllTasks = async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json({ task });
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
