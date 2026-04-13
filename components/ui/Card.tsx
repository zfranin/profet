import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export function Card({ glass = false, className = '', ...props }: CardProps) {
  const baseClasses = 'rounded-2xl lg:rounded-[2rem] overflow-hidden';
  const styleClasses = glass 
    ? 'glass-panel ghost-border' 
    : 'bg-[var(--color-surface-container-lowest)] shadow-xl shadow-gray-200/50';

  return (
    <div className={`${baseClasses} ${styleClasses} ${className}`} {...props} />
  );
}
