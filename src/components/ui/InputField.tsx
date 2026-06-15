import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'dark' | 'light';
}

export function InputField({ variant = 'light', className = '', ...props }: InputFieldProps) {
  const base = 'w-full bg-transparent outline-none text-[15px] py-3';
  const variantClass =
    variant === 'dark'
      ? 'border-b border-canvas/30 text-canvas placeholder:text-canvas/30'
      : 'border-b border-mist text-night placeholder:text-mid-grey/60';

  return <input className={`${base} ${variantClass} ${className}`} {...props} />;
}
