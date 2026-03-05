import axios from 'axios';
import {
  Task,
  CreateTaskDto,
  UpdateTaskDto,
  Holiday,
  AuthResponse,
  LoginDto,
  RegisterDto,
  User
} from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete apiClient.defaults.headers.common.Authorization;
};

export const tasksApi = {
  getAll: async (): Promise<Task[]> => {
    const { data } = await apiClient.get('/tasks');
    return data;
  },

  create: async (task: CreateTaskDto): Promise<Task> => {
    const { data } = await apiClient.post('/tasks', task);
    return data;
  },

  update: async (id: string, updates: UpdateTaskDto): Promise<Task> => {
    const { data } = await apiClient.put(`/tasks/${id}`, updates);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },

  reorder: async (tasks: Array<{ id: string; date: string; order: number }>): Promise<void> => {
    await apiClient.post('/tasks/reorder', { tasks });
  }
};

export const holidaysApi = {
  getByYear: async (year: number, countryCode: string = 'US'): Promise<Holiday[]> => {
    const { data } = await apiClient.get(`/holidays/${year}/${countryCode}`);
    return data;
  }
};

export const authApi = {
  register: async (payload: RegisterDto): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/auth/register', payload);
    return data;
  },

  login: async (payload: LoginDto): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/auth/login', payload);
    return data;
  },

  me: async (): Promise<User> => {
    const { data } = await apiClient.get('/auth/me');
    return data;
  }
};
