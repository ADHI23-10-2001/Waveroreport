import React from 'react';

interface AccentRuleProps {
  label?: string;
  tone?: 'dark' | 'light';
  className?: string;
}

export function AccentRule({ label, tone = 'dark', className = '' }: AccentRuleProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="h-px w-10 bg-accent" />
      {label &&
      <span className={`label ${tone === 'dark' ? 'text-muted' : 'text-white/60'}`}>{label}</span>
      }
    </div>);

}