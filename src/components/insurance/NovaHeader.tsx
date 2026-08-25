import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { insuranceConfig } from '../../config/insurance.config';

const productLinks = insuranceConfig.coverage.map((c) => c.title);

export function NovaHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-[70]">
      <div
        className={`border-b transition-colors duration-200 ease-premium ${
        scrolled ? 'border-ink/10 bg-ivory/85 backdrop-blur-md' : 'border-transparent bg-ivory/60 backdrop-blur-sm'}`
        }>
        
        <div className="mx-auto flex h-14 w-full max-w-shell items-center justify-between px-5 sm:px-8 lg:h-16 lg:px-12">
          <a
            href="#top"
            className="flex items-baseline gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.18em]">
            
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {insuranceConfig.brand.name}
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <span className="label text-muted">Protection</span>
            <ul className="flex items-center gap-5">
              {productLinks.slice(0, 4).map((label) =>
              <li key={label}>
                  <a
                  href="#coverage"
                  className="underline-link text-[13px] font-medium text-ink/80 transition-colors duration-150 ease-premium hover:text-ink">
                  
                    {label}
                  </a>
                </li>
              )}
            </ul>
            <span aria-hidden="true" className="h-4 w-px bg-ink/15" />
            <ul className="flex items-center gap-5">
              <li>
                <a
                  href="#how-it-works"
                  className="underline-link text-[13px] font-medium text-ink/80 hover:text-ink">
                  
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="underline-link text-[13px] font-medium text-ink/80 hover:text-ink">
                  
                  Support
                </a>
              </li>
            </ul>
          </nav>

          <a
            href="#quote"
            className="group/cta hidden h-9 items-center gap-2 rounded-[4px] bg-accent px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-[transform,background-color] duration-200 ease-premium hover:-translate-y-[2px] hover:bg-[#F45A28] lg:inline-flex">
            
            Get covered
            <span
              aria-hidden="true"
              className="transition-transform duration-200 ease-premium group-hover/cta:translate-x-1">
              
              →
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="label text-ink lg:hidden">
            
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open &&
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="border-b border-ink/10 bg-ivory px-5 pb-8 pt-6 sm:px-8 lg:hidden">
          
            <p className="label text-muted">Protection</p>
            <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
              {productLinks.map((label) =>
            <li key={label}>
                  <a
                href="#coverage"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3.5 font-display text-[20px] font-medium">
                
                    {label}
                    <span aria-hidden="true" className="text-muted">
                      →
                    </span>
                  </a>
                </li>
            )}
            </ul>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a href="#how-it-works" onClick={() => setOpen(false)} className="label text-ink">
                  How it works
                </a>
              </li>
              <li>
                <a href="#faq" onClick={() => setOpen(false)} className="label text-ink">
                  Support
                </a>
              </li>
            </ul>
            <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="mt-7 flex h-11 items-center justify-center gap-2 rounded-[4px] bg-accent text-[12px] font-semibold uppercase tracking-[0.12em] text-white">
            
              Get covered <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}