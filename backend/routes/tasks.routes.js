const { Router } = require('express');
const {
  createTask,
  getTasks,
  updateTask,
  completedTask,
  getTaskById,
  deleteTaskById,
} = require('../controllers/tasks.controller');

const route = Router();

route.get('/', getTasks);

route.post('/', createTask);

route.get('/:id', getTaskById);

route.delete('/:id', deleteTaskById);


route.put('/:id', updateTask);

route.patch('/:id', completedTask);

module.exports = route;
