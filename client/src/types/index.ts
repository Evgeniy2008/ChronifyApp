export interface Task {
  _id: string;
  userId: string;
  text: string;
  date: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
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

export interface Holiday {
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
