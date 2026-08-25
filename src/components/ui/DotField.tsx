import React from 'react';

interface DotFieldProps {
  className?: string;
}

export function DotField({ className = '' }: DotFieldProps) {
  return <div aria-hidden="true" className={`pointer-events-none bg-dots ${className}`} />;
}