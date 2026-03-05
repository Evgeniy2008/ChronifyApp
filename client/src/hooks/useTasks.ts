import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Task, CreateTaskDto, UpdateTaskDto } from '../types';
import { tasksApi } from '../api';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    try {
      const data = await tasksApi.getAll();
      setTasks(data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setTasks([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (taskData: CreateTaskDto) => {
    const newTask = await tasksApi.create(taskData);
    setTasks(prev => [...prev, newTask]);
    return newTask;
  };

  const updateTask = async (id: string, updates: UpdateTaskDto) => {
    const updated = await tasksApi.update(id, updates);
    setTasks(prev => prev.map(t => t._id === id ? updated : t));
    return updated;
  };

  const deleteTask = async (id: string) => {
    await tasksApi.delete(id);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const reorderTasks = async (reorderedTasks: Task[]) => {
    setTasks(reorderedTasks);
    const updates = reorderedTasks.map(t => ({ 
      id: t._id, 
      date: t.date, 
      order: t.order 
    }));
    await tasksApi.reorder(updates);
  };

  return {
    tasks,
    loading,
    createTask,
    updateTask,
    deleteTask,
    reorderTasks
  };
};
