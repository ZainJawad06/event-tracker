import React from 'react';
import { StatusReason } from '../types/task';

interface StatusPillProps {
  status: StatusReason;
  className?: string;
}

export const StatusPill: React.FC<StatusPillProps> = ({ status, className = '' }) => {
  const statusConfig: Record<StatusReason, { label: string; styles: string }> = {
    on_time: {
      label: 'ON TIME',
      styles: 'bg-[#EAE4D8] text-[#12151A]',
    },
    delayed: {
      label: 'DELAYED',
      styles: 'bg-[#D97706] text-white',
    },
    postponed: {
      label: 'POSTPONED',
      styles: 'bg-[#C8433A] text-[#F4F1EA]',
    },
    swapped: {
      label: 'SWAPPED',
      styles: 'bg-[#2A313D] text-[#EAE4D8] border border-[#EAE4D8]/30',
    },
    not_started: {
      label: 'NOT STARTED',
      styles: 'bg-[#181D24] text-[#F4F1EA]/50 border border-[#F4F1EA]/10',
    },
  };

  const config = statusConfig[status] || statusConfig.not_started;

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded-pill ${config.styles} ${className}`}
    >
      {config.label}
    </span>
  );
};
