import React from 'react';

interface BadgeProps {
  variant?: 'neutral' | 'accent' | 'success' | 'info' | 'primary';
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  className = '',
  icon,
}) => {
  let style = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide';

  switch (variant) {
    case 'neutral':
      style += ' bg-slate-100 text-slate-700 border border-slate-200';
      break;
    case 'accent':
      style += ' bg-[#F0EBFA] text-[#7C5CBF] border border-[#7C5CBF]/30';
      break;
    case 'success':
      style += ' bg-emerald-50 text-emerald-700 border border-emerald-200';
      break;
    case 'info':
      style += ' bg-sky-50 text-sky-700 border border-sky-200';
      break;
    case 'primary':
      style += ' bg-[#E6F1FA] text-[#0A6EBD] border border-[#0A6EBD]/20';
      break;
  }

  return (
    <span className={`${style} ${className}`}>
      {icon && <span className="w-3.5 h-3.5 flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
