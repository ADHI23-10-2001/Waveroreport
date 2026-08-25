import React from 'react';
import { images } from '../../config/insurance.config';
import { Container } from '../ui/Container';
import { ArrowLink } from '../ui/ArrowLink';

export function FeatureStory() {
  return (
    <section aria-labelledby="story-heading" className="relative">
      <div className="relative isolate overflow-hidden bg-charcoal">
        <img
          src={images.featureStory}
          alt="A family walking toward a modern house at dusk with warm light in the windows"
          loading="lazy"
          className="h-[520px] w-full object-cover opacity-[0.62] sm:h-[560px] lg:h-[640px]" />
        
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-charcoal/45" />
        
        <Container className="absolute inset-x-0 bottom-0 pb-12 lg:pb-16">
          <div className="max-w-[620px]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-white/70">Real life</span>
            </div>
            <h2
              id="story-heading"
              className="mt-5 font-display text-[26px] font-medium leading-[1.15] tracking-[-0.01em] text-white sm:text-[32px] lg:text-[38px]">
              
              Coverage should work quietly in the background while you focus on what comes next.
            </h2>
            <div className="mt-8">
              <ArrowLink href="#coverage" className="text-white">
                Explore protection
              </ArrowLink>
            </div>
          </div>
        </Container>
      </div>
    </section>);

}