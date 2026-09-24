import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { Task, StatusReason } from '../types/task';
import { EVENT_CONFIG } from '../constants/eventConfig';
import { TaskTicker } from '../components/TaskTicker';
import { TaskRow } from '../components/TaskRow';
import { MicroLabel } from '../components/MicroLabel';
import { INITIAL_SEED_TASKS } from '../constants/initialTasks';
import { RefreshCw, Zap } from 'lucide-react';

type FilterType = 'ALL' | 'HALL A' | 'HALL B' | 'HALL C';

export const TrackerScreen: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    // Initial fallback from embedded seed in case API is connecting
    return INITIAL_SEED_TASKS.map((t, idx) => ({
      ...t,
      _id: `seed-${idx + 1}`,
      updatedAt: null,
    }));
  });

  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch initial tasks from backend
  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/tasks');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setTasks(data);
        }
      }
    } catch (err) {
      console.warn('Could not fetch from /api/tasks (using seed fallback):', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();

    // Setup Socket.io connection for realtime sync
    const socket: Socket = io('/', {
      transports: ['websocket', 'polling'],
    });

    socket.on('connect', () => {
      console.log('⚡ Socket.io connected to server');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('❌ Socket.io disconnected');
      setIsConnected(false);
    });

    // Listen for task:updated change stream / server updates
    socket.on('task:updated', (updatedTask: Task) => {
      console.log('📥 Received task:updated event:', updatedTask);
      setTasks((prevTasks) => {
        const index = prevTasks.findIndex((t) => t._id === updatedTask._id);
        if (index !== -1) {
          const updated = [...prevTasks];
          updated[index] = updatedTask;
          return updated;
        } else {
          return [...prevTasks, updatedTask];
        }
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Handle single task update patch
  const handleSaveTask = async (
    taskId: string,
    updates: { presentedTime: string | null; statusReason: StatusReason; comment: string }
  ) => {
    // Auto-collapse row on save
    setExpandedTaskId(null);

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }
      // Note: rely on socket.io task:updated event to merge update into state
    } catch (err) {
      console.error('Failed to update task:', err);
      // Fallback local merge if backend is unreachable
      setTasks((prev) =>
        prev.map((t) =>
          t._id === taskId
            ? { ...t, ...updates, updatedAt: new Date().toISOString() }
            : t
        )
      );
    }
  };

  // Filter tasks client-side based on active tab
  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'HALL A') return task.hall === 'Hall A';
    if (activeFilter === 'HALL B') return task.hall === 'Hall B';
    if (activeFilter === 'HALL C') return task.hall === 'Hall C';
    return true;
  });

  const filterTabs: FilterType[] = ['ALL', 'HALL A', 'HALL B', 'HALL C'];

  return (
    <div className="min-h-screen bg-[#12151A] text-[#F4F1EA] flex flex-col pt-safe pb-safe max-w-md mx-auto relative shadow-2xl">
      {/* ── STICKY TOP CONTAINER ─────────────────────────────────────────── */}
      <div className="sticky top-0 z-30 bg-[#12151A] border-b border-cream/15">
        {/* Main Event Header */}
        <header className="px-4 py-3 flex items-center justify-between border-b border-cream/10">
          <div>
            <MicroLabel text="LIVE OPERATIONS" className="text-coral block" />
            <h1 className="font-display text-xl font-extrabold text-cream tracking-tight uppercase">
              {EVENT_CONFIG.title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#181D24] px-2.5 py-1 border border-cream/15 font-mono text-[10px]">
              <Zap
                className={`w-3 h-3 ${isConnected ? 'text-green-400' : 'text-amber-400 animate-pulse'}`}
              />
              <span className="text-cream/80 uppercase">
                {isConnected ? 'LIVE' : 'LOCAL'}
              </span>
            </div>
            <button
              onClick={fetchTasks}
              title="Refresh schedule"
              className="p-1.5 text-cream/60 hover:text-cream active:scale-90 transition-transform"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </header>

        {/* Hall Filter Tabs */}
        <div className="flex items-center justify-between px-3 py-2.5 bg-[#161A21] gap-1.5 overflow-x-auto no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`flex-1 py-1.5 px-2 font-mono text-[11px] font-bold tracking-wider uppercase transition-all rounded-pill text-center whitespace-nowrap ${
                  isActive
                    ? 'bg-coral text-cream shadow-sm'
                    : 'bg-[#1F2530] text-cream/70 hover:bg-[#28303E]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Sticky Hall-Aware Ticker Bar (Phase 5) */}
        <TaskTicker tasks={tasks} />
      </div>

      {/* ── SCROLLABLE TASK LIST ─────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto pb-12">
        <div className="px-4 py-2 flex justify-between items-center bg-[#14181F] border-b border-cream/5 font-mono text-[10px] text-cream/40 uppercase">
          <span>TRACK: {activeFilter}</span>
          <span>{filteredTasks.length} SESSIONS</span>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="p-8 text-center text-cream/40 font-mono text-xs">
            NO SESSIONS LOGGED UNDER {activeFilter}
          </div>
        ) : (
          <div className="divide-y divide-cream/10">
            {filteredTasks.map((task) => (
              <TaskRow
                key={task._id}
                task={task}
                isExpanded={expandedTaskId === task._id}
                onToggle={() =>
                  setExpandedTaskId((prev) => (prev === task._id ? null : task._id))
                }
                onSave={handleSaveTask}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer System Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#12151A]/95 backdrop-blur border-t border-cream/10 px-4 py-2 flex justify-between items-center font-mono text-[9px] text-cream/40 pb-safe">
        <span>3 PARALLEL TRACKS</span>
        <span className="text-coral">MONITORING ACTIVE</span>
        <span>{EVENT_CONFIG.date}</span>
      </footer>
    </div>
  );
};
