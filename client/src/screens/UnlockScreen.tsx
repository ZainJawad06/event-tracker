import React, { useState, useRef } from 'react';
import { Panel } from '../components/Panel';
import { MicroLabel } from '../components/MicroLabel';
import { EVENT_CONFIG } from '../constants/eventConfig';
import { ChevronUp } from 'lucide-react';

interface UnlockScreenProps {
  onUnlock: () => void;
}

export const UnlockScreen: React.FC<UnlockScreenProps> = ({ onUnlock }) => {
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    startYRef.current = clientY;
    isDraggingRef.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDraggingRef.current || startYRef.current === null) return;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const delta = clientY - startYRef.current;
    if (delta < 0) {
      // Dragging up (negative delta)
      setDragY(delta);
      if (delta < -80) {
        // Trigger unlock if swiped up more than 80px
        isDraggingRef.current = false;
        onUnlock();
      }
    }
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    startYRef.current = null;
    setDragY(0);
  };

  return (
    <Panel
      color="navy"
      withCircuit
      className="fixed inset-0 w-full h-full flex flex-col justify-between p-6 pt-safe pb-safe z-50 select-none overflow-hidden"
    >
      {/* Top Header Section with Technical Monospace Spec Labels */}
      <div className="flex justify-between items-start pt-4">
        <div>
          <MicroLabel text="SYSTEM SPEC // 2026" className="block text-cream/70 mb-1" />
          <div className="font-mono text-[10px] text-cream/50 uppercase tracking-widest">
            {EVENT_CONFIG.location}
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-xs font-bold text-coral px-2 py-0.5 border border-coral/40 tracking-wider">
            LIVE MONITOR
          </div>
          <MicroLabel text={EVENT_CONFIG.date} className="block mt-1 text-cream/60" />
        </div>
      </div>

      {/* Center Event Hero Block with technical frame styling */}
      <div className="my-auto flex flex-col items-center text-center px-2">
        <div className="inline-block px-3 py-1 bg-cream/10 border-l-2 border-coral mb-4">
          <span className="font-mono text-[11px] font-semibold tracking-widest text-cream uppercase">
            {EVENT_CONFIG.organizer} PRESENTS
          </span>
        </div>

        <h1 className="text-4xl xs:text-5xl font-extrabold tracking-tight text-cream uppercase leading-[0.95] mb-3">
          {EVENT_CONFIG.title}
        </h1>

        <p className="font-mono text-xs font-semibold text-coral tracking-widest uppercase max-w-[280px] mb-6">
          {EVENT_CONFIG.tagline}
        </p>

        {/* 3 Parallel Tracks Indicator Block */}
        <div className="grid grid-cols-3 gap-2 w-full max-w-[320px] pt-4 border-t border-cream/10">
          <div className="bg-cream/5 border border-cream/10 p-2 text-center">
            <span className="font-mono text-[10px] block text-coral font-bold">HALL A</span>
            <span className="font-mono text-[9px] text-cream/60">MAIN ARENA</span>
          </div>
          <div className="bg-cream/5 border border-cream/10 p-2 text-center">
            <span className="font-mono text-[10px] block text-coral font-bold">HALL B</span>
            <span className="font-mono text-[9px] text-cream/60">TECH ZONE</span>
          </div>
          <div className="bg-cream/5 border border-cream/10 p-2 text-center">
            <span className="font-mono text-[10px] block text-coral font-bold">HALL C</span>
            <span className="font-mono text-[9px] text-cream/60">CONNECT</span>
          </div>
        </div>
      </div>

      {/* Bottom Swipe-Up Area & Fallback Button */}
      <div className="flex flex-col items-center pb-4 w-full">
        {/* Interactive Gesture Swipe Handle */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleTouchStart}
          onMouseMove={handleTouchMove}
          onMouseUp={handleTouchEnd}
          style={{ transform: `translateY(${Math.max(dragY, -90)}px)` }}
          className="flex flex-col items-center cursor-grab active:cursor-grabbing mb-4 p-3 transition-transform duration-75 ease-out"
        >
          <ChevronUp className="w-6 h-6 text-coral animate-bounce mb-1" />
          <MicroLabel
            text="SWIPE UP TO START"
            className="text-cream tracking-widest font-semibold text-[12px]"
          />
          <div className="w-16 h-1 bg-coral/80 mt-2" />
        </div>

        {/* High contrast rectangular pill button fallback */}
        <button
          onClick={onUnlock}
          className="w-full max-w-[320px] bg-coral hover:bg-[#B53830] active:translate-y-0.5 text-cream py-3.5 px-4 font-mono text-xs font-bold tracking-widest uppercase transition-colors text-center border-0 rounded-pill"
        >
          INITIALIZE TRACKER →
        </button>

        <div className="mt-3 flex items-center justify-between w-full max-w-[320px] text-cream/40 font-mono text-[9px]">
          <span>STATUS: REALTIME SYNC</span>
          <span>CHANNELS: 3</span>
        </div>
      </div>
    </Panel>
  );
};
