import mongoose, { Document, Schema, Model } from 'mongoose';

export interface ITask extends Document {
  taskTitle: string;
  teamLead: string;
  teamName: string;
  hall: 'Hall A' | 'Hall B' | 'Hall C';
  idealTime: string;
  presentedTime: string | null;
  statusReason: 'on_time' | 'delayed' | 'postponed' | 'swapped' | 'not_started';
  comment: string;
  updatedAt: Date | null;
}

const taskSchema = new Schema<ITask>(
  {
    taskTitle: { type: String, required: true },
    teamLead: { type: String, required: true },
    teamName: { type: String, default: '' },
    hall: { type: String, enum: ['Hall A', 'Hall B', 'Hall C'], required: true },
    idealTime: { type: String, required: true },
    presentedTime: { type: String, default: null },
    statusReason: {
      type: String,
      enum: ['on_time', 'delayed', 'postponed', 'swapped', 'not_started'],
      default: 'not_started',
    },
    comment: { type: String, default: '' },
    updatedAt: { type: Date, default: null },
  },
  {
    versionKey: false,
  }
);

export const Task: Model<ITask> = mongoose.models.Task || mongoose.model<ITask>('Task', taskSchema, 'tasks');
