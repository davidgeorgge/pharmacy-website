import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary-whatsapp' | 'primary-blue' | 'secondary' | 'tertiary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary-blue',
  size = 'md',
  fullWidth = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  let baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-md transition-all duration-150 active:scale-98 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-xs';

  if (fullWidth) baseStyles += ' w-full';

  let variantStyles = '';
  switch (variant) {
    case 'primary-whatsapp':
      variantStyles =
        'bg-[#25D366] hover:bg-[#1DA851] text-slate-950 focus:ring-[#25D366] font-bold shadow-md hover:shadow-lg';
      break;
    case 'primary-blue':
      variantStyles =
        'bg-[#0A6EBD] hover:bg-[#08588F] text-white focus:ring-[#0A6EBD] shadow-md hover:shadow-lg';
      break;
    case 'secondary':
      variantStyles =
        'bg-white border-2 border-[#0A6EBD] text-[#0A6EBD] hover:bg-slate-50 focus:ring-[#0A6EBD]';
      break;
    case 'tertiary':
      variantStyles =
        'bg-transparent text-[#0A6EBD] hover:bg-slate-100 focus:ring-[#0A6EBD] border border-transparent';
      break;
    case 'danger':
      variantStyles =
        'bg-red-600 hover:bg-red-700 text-white focus:ring-red-600';
      break;
  }

  let sizeStyles = '';
  switch (size) {
    case 'sm':
      sizeStyles = 'px-3 py-1.5 text-xs h-9 min-h-[36px]';
      break;
    case 'md':
      sizeStyles = 'px-5 py-2.5 text-sm h-12 min-h-[48px]';
      break;
    case 'lg':
      sizeStyles = 'px-7 py-3 text-base h-14 min-h-[56px] text-base';
      break;
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="ms-2 text-current flex items-center">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};
