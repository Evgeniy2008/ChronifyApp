import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { LoginDto, RegisterDto } from '../types/index.js';

const signToken = (userId: string): string => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'chronify-secret', { expiresIn: '7d' });
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload: RegisterDto = req.body;

    if (!payload.name || !payload.email || !payload.password) {
      res.status(400).json({ error: 'Name, email and password are required' });
      return;
    }

    if (payload.password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters' });
      return;
    }

    const email = payload.email.toLowerCase().trim();
    const existing = await User.findOne({ email });

    if (existing) {
      res.status(409).json({ error: 'User already exists' });
      return;
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user = await User.create({
      name: payload.name.trim(),
      email,
      passwordHash
    });

    const token = signToken(user.id);

    res.status(201).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch {
    res.status(500).json({ error: 'Failed to register' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload: LoginDto = req.body;

    if (!payload.email || !payload.password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    const email = payload.email.toLowerCase().trim();
    const user = await User.findOne({ email });

    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const isValid = await bcrypt.compare(payload.password, user.passwordHash);

    if (!isValid) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = signToken(user.id);

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch {
    res.status(500).json({ error: 'Failed to login' });
  }
};

export const me = async (req: Request, res: Response): Promise<void> => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'chronify-secret') as { userId: string };
    const user = await User.findById(payload.userId).select('name email');

    if (!user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email
    });
  } catch {
    res.status(401).json({ error: 'Unauthorized' });
  }
};
