import React from 'react';

interface CornerLinesProps {
  className?: string;
  tone?: 'dark' | 'light';
  size?: number;
}

export function CornerLines({ className = '', tone = 'dark', size = 18 }: CornerLinesProps) {
  const color = tone === 'dark' ? 'border-ink/40' : 'border-white/40';
  const s = { width: size, height: size };
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`absolute left-0 top-0 border-l border-t ${color}`} style={s} />
      <span className={`absolute right-0 top-0 border-r border-t ${color}`} style={s} />
      <span className={`absolute bottom-0 left-0 border-b border-l ${color}`} style={s} />
      <span className={`absolute bottom-0 right-0 border-b border-r ${color}`} style={s} />
    </div>);

}