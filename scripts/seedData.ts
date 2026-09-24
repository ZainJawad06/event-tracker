import mongoose, { Schema, model } from 'mongoose';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { SEED_TASKS } from '../server/src/data/seedData';

dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../server/.env') });

const taskSchema = new Schema({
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
});

export const TaskModel = mongoose.models.Task || model('Task', taskSchema, 'tasks');

export async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Error: MONGODB_URI environment variable is not set.');
    console.error('Please set MONGODB_URI in .env or environment before seeding.');
    process.exit(1);
  }

  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(uri);
    console.log('Connected successfully.');

    console.log('Clearing existing tasks in collection...');
    await TaskModel.deleteMany({});

    console.log(`Inserting ${SEED_TASKS.length} tasks...`);
    const result = await TaskModel.insertMany(SEED_TASKS);
    console.log(`Successfully seeded ${result.length} tasks into the 'tasks' collection!`);

    const summaryByHall: Record<string, number> = {};
    for (const t of result) {
      summaryByHall[t.hall] = (summaryByHall[t.hall] || 0) + 1;
    }
    console.log('--- Seeding Summary ---');
    console.table(summaryByHall);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB Atlas.');
  } catch (error) {
    console.error('Error during database seeding:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  seed();
}
