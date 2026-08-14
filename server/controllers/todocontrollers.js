const taskModel = require('../models/todoModel.js');

/*
These controllers take incoming requests and utilize the
methods provided by gameModel before sending a
response back to the client (or an error message).
*/

// Get All (Read)
module.exports.taskslist = (req, res) => {
  const tasks = taskModel.list();
  res.status(200).json(tasks);
};

// Get One (Read)
module.exports.getTaskById = (req, res) => {
  const { id } = req.params;
  const take = taskModel.find(Number(id));

  if (!take) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }
  res.status(200).json(take);
};

// Create
module.exports.createTask = (req, res) => {
  const { task } = req.body;
  if (!task || !String(task).trim()) {
    return res.status(400).json({ message: 'Invalid task' });
  }

  const newTask = taskModel.create(String(task).trim());
  res.status(201).json(newTask);
};

// Update
module.exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { isDone } = req.body;
  if (isDone === undefined) {
    return res.status(400).json({ message: 'isDone is required' });
  }
  const updatedTask = taskModel.update(Number(id), isDone);

  if (!updatedTask) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.status(200).json(updatedTask);
};

// Delete
module.exports.deleteTask = (req, res) => {
  const { id } = req.params;
  const didDelete = taskModel.destroy(Number(id));

  if (!didDelete) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.sendStatus(204);
};
