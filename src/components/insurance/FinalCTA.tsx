import React from 'react';
import { images, insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { DotField } from '../ui/DotField';

export function FinalCTA() {
  return (
    <section aria-labelledby="final-heading" className="relative pb-20 pt-20 lg:pb-28 lg:pt-24">
      <Container>
        <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:pb-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-muted">Get started</span>
            </div>
            <h2
              id="final-heading"
              className="mt-5 font-display text-[30px] font-semibold uppercase leading-[1.04] tracking-[-0.02em] sm:text-[36px] lg:text-[46px]">
              
              Ready for
              <br />
              what&rsquo;s next?
            </h2>
            <p className="mt-6 max-w-[400px] text-[16px] leading-relaxed text-muted">
              Let&rsquo;s find coverage that fits your life.
            </p>
            <div className="mt-9">
              <Button as="a" href="#quote" variant="primary">
                {insuranceConfig.hero.primaryCta}
              </Button>
            </div>
            <DotField className="mt-14 hidden h-[90px] w-[170px] opacity-60 lg:block" />
          </div>

          <figure className="relative lg:col-span-7 lg:col-start-6 lg:-mb-16">
            <img
              src={images.finalCta}
              alt="A person walking along a modern city street in early morning light"
              loading="lazy"
              className="aspect-[3/2] w-full rounded-[4px] object-cover" />
            
            <figcaption className="mt-3 flex items-center justify-between">
              <span className="label text-muted">{insuranceConfig.brand.tagline}</span>
              <span className="label text-ink">04 / 04</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>);

}