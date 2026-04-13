import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ variant = 'primary', size = 'md', className = '', ...props }: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)]';
  
  const variants = {
    primary: 'bg-gradient-to-r from-[var(--color-primary)] to-[#E354A0] text-white shadow-lg shadow-[var(--color-primary)]/30 hover:shadow-xl hover:-translate-y-0.5 rounded-full',
    secondary: 'bg-white text-[var(--color-primary)] ghost-border hover:bg-[var(--color-surface-container-low)] rounded-full',
    glass: 'glass-panel text-gray-900 ghost-border hover:bg-white/40 rounded-full',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-3',
    lg: 'text-lg px-8 py-4',
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
  );
}
