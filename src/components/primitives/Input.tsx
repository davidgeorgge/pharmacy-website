import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  id,
  className = '',
  required,
  ...props
}) => {
  const inputId = id || `input-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className="flex flex-col gap-1.5 w-full text-right">
      <label htmlFor={inputId} className="text-xs font-bold text-slate-700 flex items-center justify-between">
        <span>
          {label} {required && <span className="text-red-500">*</span>}
        </span>
      </label>
      <input
        id={inputId}
        required={required}
        className={`w-full h-12 px-4 rounded-md border text-sm font-sans transition-colors bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0A6EBD] focus:border-transparent ${
          error ? 'border-red-500 bg-red-50/20' : 'border-slate-300 hover:border-slate-400'
        } ${className}`}
        {...props}
      />
      {error ? (
        <span className="text-xs text-red-600 font-medium flex items-center gap-1">
          <span>⚠️</span> {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-slate-500">{helperText}</span>
      ) : null}
    </div>
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  helperText,
  id,
  className = '',
  required,
  ...props
}) => {
  const textareaId = id || `textarea-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className="flex flex-col gap-1.5 w-full text-right">
      <label htmlFor={textareaId} className="text-xs font-bold text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        id={textareaId}
        required={required}
        rows={4}
        className={`w-full p-4 rounded-md border text-sm font-sans transition-colors bg-white text-slate-900 resize-y focus:outline-none focus:ring-2 focus:ring-[#0A6EBD] focus:border-transparent ${
          error ? 'border-red-500 bg-red-50/20' : 'border-slate-300 hover:border-slate-400'
        } ${className}`}
        {...props}
      />
      {error ? (
        <span className="text-xs text-red-600 font-medium flex items-center gap-1">
          <span>⚠️</span> {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-slate-500">{helperText}</span>
      ) : null}
    </div>
  );
};
