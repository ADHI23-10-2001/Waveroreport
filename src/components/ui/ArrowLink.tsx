import React from 'react';
import { ArrowRightIcon } from 'lucide-react';

interface ArrowLinkProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function ArrowLink({ children, href = '#', onClick, className = '' }: ArrowLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group/link inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] ${className}`}>
      
      <span className="underline-link">{children}</span>
      <ArrowRightIcon
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-200 ease-premium group-hover/link:translate-x-1" />
      
    </a>);

}