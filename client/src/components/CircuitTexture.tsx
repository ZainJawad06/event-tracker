import React from 'react';

interface CircuitTextureProps {
  className?: string;
}

export const CircuitTexture: React.FC<CircuitTextureProps> = ({ className = '' }) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none opacity-80 ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full stroke-lineArt"
        viewBox="0 0 400 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Schematic Circuit Traces */}
        <path
          d="M 40,0 L 40,120 L 120,200 L 360,200 L 360,340 L 280,420 L 60,420 L 60,580 L 140,660 L 340,660 L 340,800"
          strokeWidth="1.5"
        />
        <path
          d="M 320,0 L 320,100 L 220,200 L 180,200 L 120,260 L 120,380 L 180,440 L 320,440 L 320,620 L 240,700 L 40,700"
          strokeWidth="1.2"
        />
        <path
          d="M 180,0 L 180,80 L 80,180 L 80,320 L 160,400 L 360,400"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <path
          d="M 20,480 L 100,480 L 180,560 L 180,720 L 260,800"
          strokeWidth="1.2"
        />

        {/* Circuit Nodes / Terminals */}
        <circle cx="120" cy="200" r="3.5" fill="rgba(244,241,234,0.15)" strokeWidth="1" />
        <circle cx="360" cy="340" r="3.5" fill="rgba(244,241,234,0.15)" strokeWidth="1" />
        <circle cx="280" cy="420" r="3.5" fill="rgba(244,241,234,0.15)" strokeWidth="1" />
        <circle cx="120" cy="380" r="3" fill="rgba(244,241,234,0.15)" strokeWidth="1" />
        <circle cx="180" cy="560" r="3.5" fill="rgba(244,241,234,0.15)" strokeWidth="1" />
        <circle cx="240" cy="700" r="3" fill="rgba(244,241,234,0.15)" strokeWidth="1" />

        {/* Tech decorative crosshairs and ticks */}
        <line x1="15" y1="50" x2="25" y2="50" strokeWidth="1" />
        <line x1="20" y1="45" x2="20" y2="55" strokeWidth="1" />

        <line x1="375" y1="150" x2="385" y2="150" strokeWidth="1" />
        <line x1="380" y1="145" x2="380" y2="155" strokeWidth="1" />

        <line x1="25" y1="620" x2="35" y2="620" strokeWidth="1" />
        <line x1="30" y1="615" x2="30" y2="625" strokeWidth="1" />

        {/* Subtle grid points */}
        <circle cx="200" cy="120" r="1.5" fill="rgba(244,241,234,0.1)" />
        <circle cx="200" cy="300" r="1.5" fill="rgba(244,241,234,0.1)" />
        <circle cx="200" cy="500" r="1.5" fill="rgba(244,241,234,0.1)" />
        <circle cx="200" cy="720" r="1.5" fill="rgba(244,241,234,0.1)" />
      </svg>
    </div>
  );
};
