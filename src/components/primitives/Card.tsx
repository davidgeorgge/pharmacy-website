import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'flat' | 'elevated' | 'bordered';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'bordered',
  hoverEffect = false,
  className = '',
  ...props
}) => {
  let base = 'bg-white rounded-xl p-6 transition-all duration-200';
  if (variant === 'bordered') {
    base += ' border border-slate-200 shadow-xs';
  } else if (variant === 'elevated') {
    base += ' border border-slate-100 shadow-md';
  } else if (variant === 'flat') {
    base += ' bg-slate-50 border border-slate-200';
  }

  if (hoverEffect) {
    base += ' hover:shadow-lg hover:-translate-y-0.5 hover:border-[#0A6EBD]/40 cursor-pointer';
  }

  return (
    <div className={`${base} ${className}`} {...props}>
      {children}
    </div>
  );
};
