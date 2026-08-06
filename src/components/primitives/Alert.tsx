import React from 'react';

interface AlertProps {
  type?: 'success' | 'error' | 'info' | 'warning';
  title?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  type = 'info',
  title,
  children,
  action,
  className = '',
}) => {
  let style = 'p-4 rounded-xl border flex flex-col sm:flex-row items-start gap-3 transition-all';
  let iconSymbol = 'ℹ️';

  switch (type) {
    case 'success':
      style += ' bg-emerald-50 border-emerald-200 text-emerald-900';
      iconSymbol = '✅';
      break;
    case 'error':
      style += ' bg-red-50 border-red-200 text-red-900';
      iconSymbol = '⚠️';
      break;
    case 'info':
      style += ' bg-sky-50 border-sky-200 text-sky-900';
      iconSymbol = 'ℹ️';
      break;
    case 'warning':
      style += ' bg-amber-50 border-amber-200 text-amber-900';
      iconSymbol = '🔔';
      break;
  }

  return (
    <div className={`${style} ${className}`}>
      <span className="text-lg leading-none shrink-0">{iconSymbol}</span>
      <div className="flex-1 text-right text-sm">
        {title && <h4 className="font-bold mb-1 text-base">{title}</h4>}
        <div className="leading-relaxed">{children}</div>
      </div>
      {action && <div className="mt-2 sm:mt-0 shrink-0">{action}</div>}
    </div>
  );
};
