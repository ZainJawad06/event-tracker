import React, { useState, useEffect } from 'react';
import { Task, StatusReason } from '../types/task';
import { Panel } from './Panel';
import { MicroLabel } from './MicroLabel';
import { StatusPill } from './StatusPill';
import { ChevronDown, ChevronUp, Clock } from 'lucide-react';

interface TaskRowProps {
  task: Task;
  isExpanded: boolean;
  onToggle: () => void;
  onSave: (taskId: string, updates: { presentedTime: string | null; statusReason: StatusReason; comment: string }) => Promise<void>;
}

export const TaskRow: React.FC<TaskRowProps> = ({
  task,
  isExpanded,
  onToggle,
  onSave,
}) => {
  const [presentedTime, setPresentedTime] = useState<string>(task.presentedTime || '');
  const [statusReason, setStatusReason] = useState<StatusReason>(task.statusReason || 'not_started');
  const [comment, setComment] = useState<string>(task.comment || '');
  const [isSaving, setIsSaving] = useState(false);

  // Sync internal state when prop changes from websocket
  useEffect(() => {
    setPresentedTime(task.presentedTime || '');
    setStatusReason(task.statusReason || 'not_started');
    setComment(task.comment || '');
  }, [task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave(task._id, {
        presentedTime: presentedTime.trim() === '' ? null : presentedTime.trim(),
        statusReason,
        comment: comment.trim(),
      });
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="border-b border-cream/10 last:border-b-0">
      {/* ── COLLAPSED ROW (Navy / Dark) ────────────────────────────────────── */}
      <button
        type="button"
        onClick={onToggle}
        className={`w-full text-left p-4 pt-6 relative transition-colors focus:outline-none ${
          isExpanded ? 'bg-[#181D24]' : 'bg-[#12151A] hover:bg-[#161A20]'
        }`}
      >
        <MicroLabel text={task.hall} corner="top-left" variant="coral" />
        <div className="absolute top-2 right-4 flex items-center gap-1.5 font-mono text-[11px] text-cream/70">
          <Clock className="w-3 h-3 text-coral" />
          <span>{task.idealTime}</span>
        </div>

        <div className="flex justify-between items-start gap-3 mt-1">
          <div className="flex-1 pr-2">
            <h3 className="font-display text-base font-bold text-cream leading-tight">
              {task.taskTitle}
            </h3>
            <p className="font-mono text-xs text-cream/50 mt-1 truncate">
              {task.teamLead}
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <StatusPill status={task.statusReason} />
            {task.presentedTime && (
              <span className="font-mono text-[10px] text-coral font-bold">
                PRES: {task.presentedTime}
              </span>
            )}
            <div className="text-cream/40 mt-0.5">
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </div>
        </div>
      </button>

      {/* ── EXPANDED DETAIL VIEW (Cream Panel with Technical Form) ─────────── */}
      {isExpanded && (
        <Panel color="cream" className="p-4 border-t border-b border-navy/20">
          <div className="mb-4 pb-3 border-b border-navy/15">
            <MicroLabel text="SESSION SPECIFICATION" className="text-navy/60 block mb-1" />
            <h4 className="font-display text-lg font-bold text-navy leading-snug">
              {task.taskTitle}
            </h4>
          </div>

          {/* READ-ONLY METADATA: Label-over-value pattern */}
          <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-navy/15 text-navy">
            {/* Team Lead */}
            <div className="col-span-2">
              <span className="font-mono text-[10px] font-bold tracking-micro uppercase text-navy/60 block">
                TEAM LEAD / SPEAKER
              </span>
              <span className="font-display text-sm font-bold text-navy leading-snug">
                {task.teamLead}
              </span>
            </div>

            {/* Team Name (rendered ONLY if non-empty string per schema note) */}
            {task.teamName && task.teamName.trim() !== '' && (
              <div className="col-span-2">
                <span className="font-mono text-[10px] font-bold tracking-micro uppercase text-navy/60 block">
                  TEAM NAME
                </span>
                <span className="font-display text-sm font-bold text-navy">
                  {task.teamName}
                </span>
              </div>
            )}

            {/* Hall */}
            <div>
              <span className="font-mono text-[10px] font-bold tracking-micro uppercase text-navy/60 block">
                HALL VENUE
              </span>
              <span className="font-mono text-xs font-bold text-coral">
                {task.hall}
              </span>
            </div>

            {/* Expected Time */}
            <div>
              <span className="font-mono text-[10px] font-bold tracking-micro uppercase text-navy/60 block">
                EXPECTED TIME (24HR)
              </span>
              <span className="font-mono text-xs font-bold text-navy">
                {task.idealTime}
              </span>
            </div>
          </div>

          {/* EDITABLE FORM */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Presented Time (time input block) */}
            <div>
              <label
                htmlFor={`time-${task._id}`}
                className="font-mono text-[10px] font-bold tracking-micro uppercase text-navy/70 block mb-1"
              >
                PRESENTED TIME (HH:MM)
              </label>
              <input
                id={`time-${task._id}`}
                type="time"
                value={presentedTime}
                onChange={(e) => setPresentedTime(e.target.value)}
                className="w-full bg-white border-2 border-navy text-navy font-mono text-sm px-3 py-2 rounded-none focus:outline-none focus:border-coral"
              />
            </div>

            {/* Status Reason dropdown */}
            <div>
              <label
                htmlFor={`status-${task._id}`}
                className="font-mono text-[10px] font-bold tracking-micro uppercase text-navy/70 block mb-1"
              >
                STATUS REASON
              </label>
              <select
                id={`status-${task._id}`}
                value={statusReason}
                onChange={(e) => setStatusReason(e.target.value as StatusReason)}
                className="w-full bg-white border-2 border-navy text-navy font-mono text-sm px-3 py-2 rounded-none focus:outline-none focus:border-coral uppercase cursor-pointer"
              >
                <option value="not_started">NOT STARTED</option>
                <option value="on_time">ON TIME</option>
                <option value="delayed">DELAYED</option>
                <option value="postponed">POSTPONED</option>
                <option value="swapped">SWAPPED</option>
              </select>
            </div>

            {/* Comment multiline */}
            <div>
              <label
                htmlFor={`comment-${task._id}`}
                className="font-mono text-[10px] font-bold tracking-micro uppercase text-navy/70 block mb-1"
              >
                OPERATIONAL LOG / COMMENT
              </label>
              <textarea
                id={`comment-${task._id}`}
                rows={2}
                value={comment}
                placeholder="Enter notes, delay causes or swap details..."
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-white border-2 border-navy text-navy font-mono text-xs p-2.5 rounded-none focus:outline-none focus:border-coral placeholder:text-navy/40 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex gap-2">
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-coral hover:bg-[#B53830] active:scale-[0.98] text-cream font-mono text-xs font-bold py-3 px-4 rounded-pill uppercase tracking-widest transition-all disabled:opacity-50"
              >
                {isSaving ? 'SAVING...' : 'SAVE & LOG UPDATE'}
              </button>
              <button
                type="button"
                onClick={onToggle}
                className="bg-transparent border border-navy/40 hover:bg-navy/10 text-navy font-mono text-xs font-bold py-3 px-4 rounded-pill uppercase tracking-widest transition-all"
              >
                CANCEL
              </button>
            </div>
          </form>
        </Panel>
      )}
    </div>
  );
};
