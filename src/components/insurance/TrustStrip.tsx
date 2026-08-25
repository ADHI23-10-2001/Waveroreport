import React from 'react';
import { insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';

const { trust } = insuranceConfig;

export function TrustStrip() {
  return (
    <section aria-label={trust.label} className="mt-16 border-y border-ink/10 lg:mt-24">
      <Container>
        <div className="flex flex-col gap-6 py-7 lg:flex-row lg:items-center lg:gap-10">
          <p className="label shrink-0 text-accent">{trust.label}</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:flex lg:flex-1 lg:items-center lg:justify-between">
            {trust.points.map((point) =>
            <li key={point.index} className="flex items-baseline gap-2.5">
                <span className="label text-muted">{point.index}</span>
                <span className="text-[14px] font-medium leading-snug">{point.label}</span>
              </li>
            )}
          </ul>
        </div>
      </Container>
    </section>);

}