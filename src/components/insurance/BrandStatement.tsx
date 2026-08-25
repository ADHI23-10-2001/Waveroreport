import React from 'react';
import { Container } from '../ui/Container';
import { GridGraphic } from '../ui/GridGraphic';

export function BrandStatement() {
  return (
    <section aria-labelledby="statement-heading" className="relative overflow-hidden bg-ink py-24 lg:py-32">
      <GridGraphic tone="light" />
      <Container className="relative">
        <div className="max-w-[720px]">
          <span aria-hidden="true" className="block h-px w-16 bg-accent" />
          <h2
            id="statement-heading"
            className="mt-8 font-display text-[30px] font-semibold uppercase leading-[1.05] tracking-[-0.01em] text-ivory sm:text-[38px] lg:text-[46px]">
            
            Protection should feel simple.
          </h2>
          <p className="mt-6 text-[16px] text-ivory/60 lg:text-[18px]">
            Less complexity. More confidence.
          </p>
        </div>
      </Container>
    </section>);

}