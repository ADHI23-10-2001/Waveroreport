import React from 'react';
import { insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';
import { OrbitGraphic } from '../ui/OrbitGraphic';

const { values } = insuranceConfig;

export function WhyNova() {
  return (
    <section aria-labelledby="why-heading" className="py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-muted">Why Wavero Report</span>
            </div>
            <h2
              id="why-heading"
              className="mt-5 font-display text-[28px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[34px] lg:text-[40px]">
              
              Insurance without the unnecessary complexity.
            </h2>
            <OrbitGraphic label="You" className="mt-14 hidden w-[220px] lg:block" />
          </div>

          <div className="lg:col-span-7">
            <dl className="border-t border-ink/12">
              {values.map((value) =>
              <div
                key={value.index}
                className="grid grid-cols-12 gap-4 border-b border-ink/12 py-7 lg:gap-8 lg:py-9">
                
                  <dt className="col-span-12 flex items-baseline gap-5 lg:col-span-5">
                    <span className="font-display text-[34px] font-light leading-none text-ink/25 lg:text-[44px]">
                      {value.index}
                    </span>
                    <span className="font-display text-[20px] font-medium leading-tight lg:text-[24px]">
                      {value.title}
                    </span>
                  </dt>
                  <dd className="col-span-12 text-[14px] leading-relaxed text-muted lg:col-span-7 lg:text-[15px]">
                    {value.copy}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </Container>
    </section>);

}