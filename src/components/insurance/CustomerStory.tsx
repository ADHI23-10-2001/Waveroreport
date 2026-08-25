import React from 'react';
import { images } from '../../config/insurance.config';
import { Container } from '../ui/Container';
import { CornerLines } from '../ui/CornerLines';

export function CustomerStory() {
  return (
    <section aria-labelledby="customer-heading" className="border-y border-ink/10 py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <figure className="relative lg:col-span-5">
            <img
              src={images.customerStory}
              alt="A woman sitting at a kitchen table in soft natural light"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[4px] object-cover" />
            
            <CornerLines tone="light" className="m-3" />
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <p id="customer-heading" className="label text-accent">
              Sample customer story
            </p>
            <blockquote className="mt-6">
              <p className="font-display text-[24px] font-medium leading-[1.25] tracking-[-0.01em] sm:text-[30px] lg:text-[34px]">
                &ldquo;Everything felt easier once we could see our options clearly.&rdquo;
              </p>
              <footer className="mt-7 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-ink/25" />
                <cite className="not-italic text-[14px] font-medium text-ink">Sample Customer</cite>
              </footer>
            </blockquote>
            <p className="mt-8 max-w-[420px] text-[13px] leading-relaxed text-muted">
              Illustrative story written for this demonstration. Wavero Report is a fictional brand, so
              no real customer data, ratings, or performance claims are presented anywhere on this
              page.
            </p>
          </div>
        </div>
      </Container>
    </section>);

}