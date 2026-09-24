import React from 'react';

export interface MicroLabelProps {
  text: string;
  corner?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'inline';
  className?: string;
  variant?: 'light' | 'dark' | 'coral' | 'muted';
}

export const MicroLabel: React.FC<MicroLabelProps> = ({
  text,
  corner = 'inline',
  className = '',
  variant = 'muted',
}) => {
  const cornerStyles = {
    'top-left': 'absolute top-2 left-3',
    'top-right': 'absolute top-2 right-3',
    'bottom-left': 'absolute bottom-2 left-3',
    'bottom-right': 'absolute bottom-2 right-3',
    inline: 'inline-block',
  };

  const variantStyles = {
    light: 'text-[#EAE4D8]',
    dark: 'text-[#12151A]',
    coral: 'text-[#C8433A]',
    muted: 'text-[#F4F1EA]/60',
  };

  return (
    <span
      className={`font-mono text-[11px] font-medium uppercase tracking-micro leading-none select-none ${cornerStyles[corner]} ${variantStyles[variant]} ${className}`}
    >
      {text}
    </span>
  );
};
