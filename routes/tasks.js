const express = require("express");
const {
  getAllTasks,
  getTask,
  updateTask,
  createAllTasks,
  deleteTask,
} = require("../controllers/tasks");
const router = express.Router();

router.route("/").get(getAllTasks).get(getTask);
router.route("/").post(createAllTasks);
router.route("/:id").get(getTask);
router.route("/:id").patch(updateTask);
router.route("/:id").delete(deleteTask);

module.exports = router;
