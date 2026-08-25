import React from 'react';
import { ArrowRightIcon } from 'lucide-react';

type Variant = 'primary' | 'dark' | 'outline';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  as?: 'button' | 'a';
  href?: string;
  withArrow?: boolean;
  children: React.ReactNode;
}

const base =
'group/btn inline-flex items-center justify-center gap-2.5 rounded-[4px] px-6 h-11 text-[12px] font-semibold uppercase tracking-[0.12em] transition-[transform,background-color,color,border-color] duration-200 ease-premium hover:-translate-y-[2px]';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-white hover:bg-[#F45A28]',
  dark: 'bg-ink text-ivory hover:bg-charcoal',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory'
};

export function Button({
  variant = 'primary',
  as = 'button',
  href,
  withArrow = true,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const content =
  <>
      <span>{children}</span>
      {withArrow &&
    <ArrowRightIcon
      aria-hidden="true"
      className="h-3.5 w-3.5 transition-transform duration-200 ease-premium group-hover/btn:translate-x-1" />

    }
    </>;


  if (as === 'a') {
    return (
      <a
        href={href}
        onClick={rest.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        className={`${base} ${variants[variant]} ${className}`}>
        
        {content}
      </a>);

  }

  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {content}
    </button>);

}