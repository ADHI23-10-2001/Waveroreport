import React from 'react';

interface GridGraphicProps {
  className?: string;
  tone?: 'dark' | 'light';
  fade?: boolean;
}

export function GridGraphic({ className = '', tone = 'dark', fade = true }: GridGraphicProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${
      tone === 'dark' ? 'bg-grid' : 'bg-grid-light'} ${
      className}`}
      style={
      fade ?
      {
        maskImage: 'radial-gradient(70% 70% at 50% 40%, #000 40%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(70% 70% at 50% 40%, #000 40%, transparent 100%)'
      } :
      undefined
      } />);


}