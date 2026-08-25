import React from 'react';

interface OrbitGraphicProps {
  className?: string;
  label?: string;
  tone?: 'dark' | 'light';
}

/**
 * Concentric CSS rings with slowly rotating markers — an abstract stand-in for
 * protection surrounding the customer. Deliberately not a shield.
 */
export function OrbitGraphic({ className = '', label = 'WAVERO', tone = 'dark' }: OrbitGraphicProps) {
  const ring = tone === 'dark' ? 'border-ink/15' : 'border-white/20';
  const dash = tone === 'dark' ? 'border-ink/25' : 'border-white/25';
  const text = tone === 'dark' ? 'text-ink' : 'text-white';

  return (
    <div aria-hidden="true" className={`relative aspect-square ${className}`}>
      <div className={`absolute inset-0 rounded-full border ${ring}`} />
      <div className={`absolute inset-[12%] rounded-full border border-dashed ${dash}`} />
      <div className={`absolute inset-[26%] rounded-full border ${ring}`} />

      <div className="absolute inset-0 animate-orbit">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-ink/50" />
      </div>
      <div className="absolute inset-[12%] animate-orbit-reverse">
        <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime" />
        <span className="absolute right-0 top-1/2 h-1.5 w-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/40" />
      </div>

      <span aria-hidden="true" className="absolute left-[8%] right-[8%] top-1/2 h-px bg-ink/10" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`label ${text}`}>{label}</span>
      </div>
    </div>);

}