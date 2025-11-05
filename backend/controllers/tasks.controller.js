const Task = require('../models/tasks.model');
module.exports = {
  createTask: async (req, res) => {
    const { title, description } = req.body;
    try {
      const task = await Task.create({ title, description });
      res.status(201).send(task);
    } catch (error) {
      res.status(500).send({ error: 'Failed to create task' });
    }
  },

  getTasks: async (req, res) => {
    try {
      const { status } = req.query;
      let whereClause = {};
      
      if (status !== undefined) {
        if (status === 'pendente' || status === 'pending') {
          whereClause.completed = false;
        } else if (status === 'concluida' || status === 'completed') {
          whereClause.completed = true;
        }
      }
      
      const tasks = await Task.findAll({ where: whereClause });
      res.send(tasks);
    } catch (error) {
      res.status(500).send({ error: 'Failed to retrieve tasks' });
    }
  },
  updateTask: async (req, res) => {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    try {
      const task = await Task.findByPk(id);
      if (!task) {
        return res.status(404).send({ error: 'Task not found' });
      }
      await Task.update({ title, description, completed }, { where: { id } });
      const t = await Task.findByPk(id);
      res.send(t);
    } catch (error) {
      res.status(500).send({ error: 'Failed to update task' });
    }
  },

  completedTask: async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    try {
      const task = await Task.findByPk(id);
      if (!task) {
        return res.status(404).send({ error: 'Task not found' });
      }
      await Task.update({ completed }, { where: { id } });
      const t = await Task.findByPk(id);
      res.send(t);
    } catch (error) {
      res.status(500).send({ error: 'Failed to update task' });
    }
  },

  getTaskById: async (req, res) => {
    const { id } = req.params;

    try {
      const task = await Task.findByPk(id);
      if (!task) {
        return res.status(404).send({ error: 'Task not found' });
      }
      res.send(task);
    } catch (error) {
      res.status(500).send({ error: 'Failed to retrieve task' });
    }
  },
  deleteTaskById: async (req, res) => {
    const { id } = req.params;

    try {
      const task = await Task.findByPk(id);
      if (!task) {
        return res.status(404).send({ error: 'Task not found' });
      }
      await Task.destroy({ where: { id } });
      res.send({ message: 'Task deleted successfully' });
    } catch (error) {
      res.status(500).send({ error: 'Failed to delete task' });
    }
  },
};
