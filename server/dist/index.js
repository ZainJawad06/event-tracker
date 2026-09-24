"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
const Task_1 = require("./models/Task");
const seedData_1 = require("./data/seedData");
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'PATCH', 'POST'],
    },
});
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// In-memory store fallback when MongoDB is not connected yet
let inMemoryTasks = seedData_1.SEED_TASKS.map((t, idx) => ({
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
        await mongoose_1.default.connect(uri);
        isDbConnected = true;
        console.log('✅ Connected to MongoDB Atlas successfully.');
        // Check if tasks collection is empty; if so, seed automatically
        const count = await Task_1.Task.countDocuments();
        if (count === 0) {
            console.log('Tasks collection is empty. Auto-seeding initial agenda...');
            await Task_1.Task.insertMany(seedData_1.SEED_TASKS);
            console.log('✅ Auto-seeded successfully.');
        }
        // Set up MongoDB Change Stream
        try {
            const taskChangeStream = Task_1.Task.watch([], { fullDocument: 'updateLookup' });
            console.log('⚡ MongoDB Change Stream active and watching tasks collection.');
            taskChangeStream.on('change', (change) => {
                console.log(`[ChangeStream] Event detected: ${change.operationType}`);
                if (change.operationType === 'update' ||
                    change.operationType === 'replace' ||
                    change.operationType === 'insert') {
                    const doc = change.fullDocument;
                    if (doc) {
                        console.log(`[ChangeStream] Emitting task:updated for task ${doc._id} (${doc.taskTitle})`);
                        io.emit('task:updated', doc);
                    }
                }
            });
            taskChangeStream.on('error', (err) => {
                console.error('[ChangeStream Error]:', err);
            });
        }
        catch (csErr) {
            console.warn('⚠️ MongoDB Change Stream could not be initialized (Change streams require a replica set / Atlas).', csErr);
        }
    }
    catch (err) {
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
app.get('/api/tasks', async (req, res) => {
    try {
        const { hall } = req.query;
        const filter = {};
        if (hall && typeof hall === 'string' && ['Hall A', 'Hall B', 'Hall C'].includes(hall)) {
            filter.hall = hall;
        }
        if (isDbConnected) {
            const tasks = await Task_1.Task.find(filter).sort({ idealTime: 1 }).lean();
            return res.json(tasks);
        }
        else {
            let filtered = [...inMemoryTasks];
            if (filter.hall) {
                filtered = filtered.filter((t) => t.hall === filter.hall);
            }
            filtered.sort((a, b) => a.idealTime.localeCompare(b.idealTime));
            return res.json(filtered);
        }
    }
    catch (err) {
        console.error('Error fetching tasks:', err);
        return res.status(500).json({ error: 'Failed to fetch tasks', details: err.message });
    }
});
// PATCH /api/tasks/:id — updates presentedTime, statusReason, comment in ONE update() call, sets updatedAt to now
app.patch('/api/tasks/:id', async (req, res) => {
    const { id } = req.params;
    const { presentedTime, statusReason, comment } = req.body;
    // Validate statusReason if provided
    const validStatuses = ['on_time', 'delayed', 'postponed', 'swapped', 'not_started'];
    if (statusReason && !validStatuses.includes(statusReason)) {
        return res
            .status(400)
            .json({ error: `Invalid statusReason. Allowed values: ${validStatuses.join(', ')}` });
    }
    const updateFields = {
        updatedAt: new Date(),
    };
    if (presentedTime !== undefined)
        updateFields.presentedTime = presentedTime;
    if (statusReason !== undefined)
        updateFields.statusReason = statusReason;
    if (comment !== undefined)
        updateFields.comment = comment;
    try {
        if (isDbConnected && mongoose_1.default.isValidObjectId(id)) {
            const updatedDoc = await Task_1.Task.findByIdAndUpdate(id, { $set: updateFields }, { new: true, runValidators: true }).lean();
            if (!updatedDoc) {
                return res.status(404).json({ error: 'Task not found' });
            }
            // If change stream is running, it will emit task:updated. Emit as backup/instant response as well.
            io.emit('task:updated', updatedDoc);
            return res.json(updatedDoc);
        }
        else {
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
    }
    catch (err) {
        console.error('Error updating task:', err);
        return res.status(500).json({ error: 'Failed to update task', details: err.message });
    }
});
const PORT = process.env.PORT || 5000;
server.listen(PORT, async () => {
    console.log(`🚀 Server listening on http://localhost:${PORT}`);
    await initDatabase();
});
