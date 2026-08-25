import React from 'react';
import { insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';

const { brand, footer } = insuranceConfig;

export function NovaFooter() {
  return (
    <footer className="border-t border-ink/12 bg-ivory pb-10 pt-16 lg:pt-24">
      <Container>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-12">
          <div className="col-span-2 sm:col-span-5">
            <p className="flex items-baseline gap-2 font-display text-[14px] font-semibold uppercase tracking-[0.18em]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {brand.name}
            </p>
            <p className="mt-4 max-w-[280px] text-[14px] leading-relaxed text-muted">
              {brand.tagline}
            </p>
          </div>

          {footer.columns.map((column) =>
          <nav key={column.title} aria-label={column.title} className="sm:col-span-3">
              <h2 className="label text-muted">{column.title}</h2>
              <ul className="mt-5 flex flex-col gap-2.5">
                {column.links.map((link) =>
              <li key={link}>
                    <a
                  href={column.title === 'Protection' ? '#coverage' : '#faq'}
                  className="underline-link text-[14px] text-ink/80 transition-colors duration-150 ease-premium hover:text-ink">
                  
                      {link}
                    </a>
                  </li>
              )}
              </ul>
            </nav>
          )}

          <nav aria-label="Legal" className="sm:col-span-1">
            <h2 className="label text-muted">Legal</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {footer.legal.map((link) =>
              <li key={link}>
                  <a
                  href="#top"
                  className="underline-link text-[14px] text-ink/80 transition-colors duration-150 ease-premium hover:text-ink">
                  
                    {link}
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-muted">{footer.copyright}</p>
          <a href="#top" className="label text-ink">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>);

}