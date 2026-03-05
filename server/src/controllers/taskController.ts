import { Response } from 'express';
import { Task } from '../models/Task.js';
import { AuthenticatedRequest, CreateTaskDto, UpdateTaskDto, ReorderTaskDto } from '../types/index.js';

export const getAllTasks = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const tasks = await Task.find({ userId }).sort({ date: 1, order: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

export const createTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const taskData: CreateTaskDto = req.body;
    
    if (!taskData.text || !taskData.date) {
      res.status(400).json({ error: 'Text and date are required' });
      return;
    }

    if (taskData.order === undefined) {
      const tasksOnDate = await Task.find({ userId, date: taskData.date });
      taskData.order = tasksOnDate.length;
    }

    const task = new Task({ ...taskData, userId });
    await task.save();
    
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
};

export const updateTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const updates: UpdateTaskDto = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: id, userId },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};

export const deleteTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const task = await Task.findOneAndDelete({ _id: id, userId });

    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

export const reorderTasks = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { tasks }: { tasks: ReorderTaskDto[] } = req.body;

    if (!Array.isArray(tasks)) {
      res.status(400).json({ error: 'Tasks array is required' });
      return;
    }

    const updatePromises = tasks.map(({ id, date, order }) =>
      Task.findOneAndUpdate({ _id: id, userId }, { date, order })
    );

    await Promise.all(updatePromises);

    res.json({ message: 'Tasks reordered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reorder tasks' });
  }
};
