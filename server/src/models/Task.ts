import mongoose, { Schema, Document } from 'mongoose';
import { ITask } from '../types/index.js';

export interface ITaskDocument extends ITask, Document {}

const TaskSchema = new Schema<ITaskDocument>(
  {
    userId: {
      type: String,
      required: true,
      index: true
    },
    text: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: String,
      required: true,
      index: true
    },
    order: {
      type: Number,
      required: true,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

TaskSchema.index({ userId: 1, date: 1, order: 1 });

export const Task = mongoose.model<ITaskDocument>('Task', TaskSchema);
