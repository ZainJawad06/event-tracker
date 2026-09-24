import express, { Request, Response } from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { Task } from './models/Task';
import { SEED_TASKS, ITaskSeed } from './data/seedData';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'PATCH', 'POST'],
  },
});

app.use(cors());
app.use(express.json());

export interface ITaskItem extends ITaskSeed {
  _id: string;
}

// In-memory store fallback when MongoDB is not connected yet
let inMemoryTasks: ITaskItem[] = SEED_TASKS.map((t, idx) => ({
  ...t,
  _id: `mock-${idx + 1}`,
}));

let isDbConnected = false;

// ── MONGODB CONNECTION & CHANGE STREAMS ───────────────────────────────────────
async function initDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('⚠️  MONGODB_URI is not set. Running in local in-memory fallback mode.');
    console.warn('👉 Set MONGODB_URI in .env to connect to MongoDB Atlas & enable real Change Streams.');
    return;
  }

  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(uri);
    isDbConnected = true;
    console.log('✅ Connected to MongoDB Atlas successfully.');

    // Check if tasks collection is empty; if so, seed automatically
    const count = await Task.countDocuments();
    if (count === 0) {
      console.log('Tasks collection is empty. Auto-seeding initial agenda...');
      await Task.insertMany(SEED_TASKS);
      console.log('✅ Auto-seeded successfully.');
    }

    // Set up MongoDB Change Stream
    try {
      const taskChangeStream = Task.watch([], { fullDocument: 'updateLookup' });
      console.log('⚡ MongoDB Change Stream active and watching tasks collection.');

      taskChangeStream.on('change', (change) => {
        console.log(`[ChangeStream] Event detected: ${change.operationType}`);
        if (
          change.operationType === 'update' ||
          change.operationType === 'replace' ||
          change.operationType === 'insert'
        ) {
          const doc = (change as any).fullDocument;
          if (doc) {
            console.log(`[ChangeStream] Emitting task:updated for task ${doc._id} (${doc.taskTitle})`);
            io.emit('task:updated', doc);
          }
        }
      });

      taskChangeStream.on('error', (err) => {
        console.error('[ChangeStream Error]:', err);
      });
    } catch (csErr) {
      console.warn(
        '⚠️ MongoDB Change Stream could not be initialized (Change streams require a replica set / Atlas).',
        csErr
      );
    }
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
    console.warn('Falling back to local in-memory state.');
  }
}

// ── SOCKET.IO CONNECTION ─────────────────────────────────────────────────────
io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
  });
});

// ── REST API ROUTES ──────────────────────────────────────────────────────────

// GET /api/tasks — all tasks sorted by idealTime, optional ?hall=Hall A
app.get('/api/tasks', async (req: Request, res: Response) => {
  try {
    const { hall } = req.query;
    const filter: Record<string, any> = {};
    if (hall && typeof hall === 'string' && ['Hall A', 'Hall B', 'Hall C'].includes(hall)) {
      filter.hall = hall;
    }

    if (isDbConnected) {
      const tasks = await Task.find(filter).sort({ idealTime: 1 }).lean();
      return res.json(tasks);
    } else {
      let filtered = [...inMemoryTasks];
      if (filter.hall) {
        filtered = filtered.filter((t) => t.hall === filter.hall);
      }
      filtered.sort((a, b) => a.idealTime.localeCompare(b.idealTime));
      return res.json(filtered);
    }
  } catch (err: any) {
    console.error('Error fetching tasks:', err);
    return res.status(500).json({ error: 'Failed to fetch tasks', details: err.message });
  }
});

// PATCH /api/tasks/:id — updates presentedTime, statusReason, comment in ONE update() call, sets updatedAt to now
app.patch('/api/tasks/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { presentedTime, statusReason, comment } = req.body;

  // Validate statusReason if provided
  const validStatuses = ['on_time', 'delayed', 'postponed', 'swapped', 'not_started'];
  if (statusReason && !validStatuses.includes(statusReason)) {
    return res
      .status(400)
      .json({ error: `Invalid statusReason. Allowed values: ${validStatuses.join(', ')}` });
  }

  const updateFields: Record<string, any> = {
    updatedAt: new Date(),
  };
  if (presentedTime !== undefined) updateFields.presentedTime = presentedTime;
  if (statusReason !== undefined) updateFields.statusReason = statusReason;
  if (comment !== undefined) updateFields.comment = comment;

  try {
    if (isDbConnected && mongoose.isValidObjectId(id)) {
      const updatedDoc = await Task.findByIdAndUpdate(
        id,
        { $set: updateFields },
        { new: true, runValidators: true }
      ).lean();

      if (!updatedDoc) {
        return res.status(404).json({ error: 'Task not found' });
      }

      // If change stream is running, it will emit task:updated. Emit as backup/instant response as well.
      io.emit('task:updated', updatedDoc);
      return res.json(updatedDoc);
    } else {
      // In-memory fallback
      const taskIndex = inMemoryTasks.findIndex((t) => t._id === id);
      if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
      }

      inMemoryTasks[taskIndex] = {
        ...inMemoryTasks[taskIndex],
        ...updateFields,
      };

      const updatedTask = inMemoryTasks[taskIndex];
      io.emit('task:updated', updatedTask);
      return res.json(updatedTask);
    }
  } catch (err: any) {
    console.error('Error updating task:', err);
    return res.status(500).json({ error: 'Failed to update task', details: err.message });
  }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, async () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
  await initDatabase();
});
