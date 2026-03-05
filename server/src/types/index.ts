import { Request } from 'express';

export interface ITask {
  userId: string;
  text: string;
  date: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthenticatedRequest extends Request {
  userId?: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface IHoliday {
  name: string;
  localName: string;
  date: string;
  countryCode: string;
}

export interface CreateTaskDto {
  text: string;
  date: string;
  order?: number;
}

export interface UpdateTaskDto {
  text?: string;
  date?: string;
  order?: number;
}

export interface ReorderTaskDto {
  id: string;
  date: string;
  order: number;
}
