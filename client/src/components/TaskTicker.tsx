import React, { useState, useEffect } from 'react';
import { Panel } from './Panel';
import { Task } from '../types/task';
import { Radio } from 'lucide-react';

interface TaskTickerProps {
  tasks: Task[];
}

export const TaskTicker: React.FC<TaskTickerProps> = ({ tasks }) => {
  const [tickerIndex, setTickerIndex] = useState(0);

  // Compute ticker messages based on current tasks
  const getTickerMessages = (): string[] => {
    const messages: string[] = [];
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const timeToMinutes = (timeStr: string) => {
      const [h, m] = timeStr.split(':').map(Number);
      return (h || 0) * 60 + (m || 0);
    };

    const halls = ['Hall A', 'Hall B', 'Hall C'] as const;

    // 1. For each hall independently, find current task (closest past start time)
    halls.forEach((hall) => {
      const hallTasks = tasks.filter((t) => t.hall === hall);
      if (hallTasks.length === 0) return;

      // Filter tasks whose idealTime is <= currentMinutes
      const pastOrCurrentTasks = hallTasks.filter((t) => timeToMinutes(t.idealTime) <= currentMinutes);

      let currentTask: Task | undefined;
      if (pastOrCurrentTasks.length > 0) {
        // Pick the one with highest idealTime <= currentMinutes
        currentTask = pastOrCurrentTasks.reduce((prev, curr) =>
          timeToMinutes(curr.idealTime) > timeToMinutes(prev.idealTime) ? curr : prev
        );
      } else {
        // If before start of day, take the first task of the hall
        currentTask = hallTasks[0];
      }

      if (currentTask) {
        const statusPrefix =
          currentTask.statusReason !== 'not_started' && currentTask.statusReason !== 'on_time'
            ? `${currentTask.statusReason.toUpperCase()}: `
            : '';
        messages.push(`${hall.toUpperCase()} — ${statusPrefix}${currentTask.taskTitle} (${currentTask.idealTime})`);
      }
    });

    // 2. Most recent status update across any hall (within last ~10 min)
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const recentUpdates = tasks
      .filter((t) => t.updatedAt && new Date(t.updatedAt) >= tenMinutesAgo)
      .sort((a, b) => new Date(b.updatedAt!).getTime() - new Date(a.updatedAt!).getTime());

    if (recentUpdates.length > 0) {
      const recent = recentUpdates[0];
      messages.push(
        `UPDATE: ${recent.hall.toUpperCase()} — ${recent.statusReason.toUpperCase()}: ${recent.taskTitle}`
      );
    }

    if (messages.length === 0) {
      messages.push('RACEx360 2026 — ALL TRACKS ACTIVE & SYNCHRONIZED');
    }

    return messages;
  };

  const messages = getTickerMessages();

  useEffect(() => {
    if (messages.length <= 1) return;
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % messages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [messages.length]);

  const currentMessage = messages[tickerIndex % messages.length] || messages[0];

  return (
    <Panel
      color="coral"
      cornerLabel="LIVE"
      cornerLabelPosition="top-left"
      cornerLabelRight="CH:3"
      className="p-3 pt-6 border-b border-navy/40 shadow-sm"
    >
      <div className="flex items-center gap-2 overflow-hidden">
        <Radio className="w-3.5 h-3.5 text-cream shrink-0 animate-pulse" />
        <div className="font-mono text-xs font-bold text-cream truncate tracking-tight uppercase">
          {currentMessage}
        </div>
      </div>
    </Panel>
  );
};
