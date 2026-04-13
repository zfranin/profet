import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'safe' | 'warning' | 'danger' | 'info' | 'neutral';
}

export function Badge({ variant = 'neutral', className = '', ...props }: BadgeProps) {
  const variants = {
    safe: 'bg-[var(--color-tertiary-container)] text-[#006B2F]',
    warning: 'bg-[#FFF3C4] text-[#805C00]',
    danger: 'bg-[var(--color-primary-container)] text-[var(--color-primary)]',
    info: 'bg-[var(--color-secondary-container)] text-[#00526B]',
    neutral: 'bg-gray-100 text-gray-700',
  };

  return (
    <span 
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${variants[variant]} ${className}`} 
      {...props} 
    />
  );
}
