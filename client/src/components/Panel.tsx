import React from 'react';
import { CircuitTexture } from './CircuitTexture';
import { MicroLabel } from './MicroLabel';

export interface PanelProps {
  color?: 'navy' | 'cream' | 'coral';
  cornerLabel?: string;
  cornerLabelPosition?: 'top-left' | 'top-right';
  cornerLabelRight?: string;
  withCircuit?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const Panel: React.FC<PanelProps> = ({
  color = 'navy',
  cornerLabel,
  cornerLabelPosition = 'top-left',
  cornerLabelRight,
  withCircuit = false,
  className = '',
  children,
  onClick,
  style,
}) => {
  const colorStyles = {
    navy: 'bg-[#12151A] text-[#F4F1EA]',
    cream: 'bg-[#EAE4D8] text-[#12151A]',
    coral: 'bg-[#C8433A] text-[#F4F1EA]',
  };

  const labelVariant = color === 'cream' ? 'dark' : color === 'coral' ? 'light' : 'muted';

  return (
    <div
      onClick={onClick}
      style={style}
      className={`relative rounded-none overflow-hidden transition-colors ${colorStyles[color]} ${className}`}
    >
      {color === 'navy' && withCircuit && <CircuitTexture />}

      {cornerLabel && (
        <MicroLabel
          text={cornerLabel}
          corner={cornerLabelPosition}
          variant={labelVariant}
        />
      )}

      {cornerLabelRight && (
        <MicroLabel
          text={cornerLabelRight}
          corner="top-right"
          variant={labelVariant}
        />
      )}

      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};
