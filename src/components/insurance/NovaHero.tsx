import React from 'react';
import { motion } from 'framer-motion';
import { insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { ArrowLink } from '../ui/ArrowLink';
import { DotField } from '../ui/DotField';

const { hero, brand } = insuranceConfig;

const ease = [0.23, 1, 0.32, 1] as const;

export function NovaHero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 hidden h-[520px] w-[520px] rounded-full bg-lavender/45 blur-[2px] lg:block"
        style={{ clipPath: 'inset(0 0 0 0)' }} />
      
      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Editorial type column */}
          <div className="lg:col-span-6 lg:pt-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="flex items-center gap-3">
              
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-muted">{hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease }}
              className="mt-6 font-display text-[38px] font-semibold leading-[1.02] tracking-[-0.02em] sm:text-[46px] lg:text-[60px]">
              
              Protection
              <br />
              for real life.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease }}
              className="mt-6 max-w-[440px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
              
              {hero.supporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease }}
              className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              
              <Button as="a" href="#quote" variant="primary">
                {hero.primaryCta}
              </Button>
              <ArrowLink href="#how-it-works">{hero.secondaryCta}</ArrowLink>
            </motion.div>

            {/* Hero graphic system: protection ring + markers + labels */}
            <div className="relative mt-14 hidden h-[168px] xl:block">
              <DotField className="absolute left-0 top-6 h-[120px] w-[130px] opacity-60" />
              <div aria-hidden="true" className="absolute left-[166px] top-0 h-[168px] w-[168px]">
                <div className="absolute inset-0 rounded-full border border-ink/15" />
                <div className="absolute inset-[14%] rounded-full border border-dashed border-ink/20" />
                <div className="absolute inset-0 animate-orbit">
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
                  <span className="absolute bottom-[8%] right-[10%] h-1.5 w-1.5 rounded-full bg-lime" />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                  <span className="label text-ink">{brand.name.split(' ')[0]}</span>
                  <span className="label text-muted">{brand.name.split(' ')[1]}</span>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="absolute left-[346px] top-[84px] h-px w-[64px] bg-ink/15" />
              
              <p className="absolute left-[424px] top-[70px] w-[150px] text-[11px] uppercase leading-[1.6] tracking-[0.12em] text-muted">
                One brand.
                <br />
                Every kind of cover.
              </p>
            </div>
          </div>

          {/* Image column, offset for asymmetry */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="relative lg:col-span-6 lg:col-start-7 lg:-mt-6">
            
            <div className="group relative overflow-hidden bg-lavender/40">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                width={928}
                height={1160}
                className="aspect-[4/5] w-full object-cover transition-transform duration-[600ms] ease-premium group-hover:scale-[1.03] sm:aspect-[3/2] lg:aspect-[4/5]" />
              
            </div>
            <figcaption className="mt-3 flex items-center justify-between">
              <span className="label text-muted">{brand.tagline}</span>
              <span className="label text-ink">{hero.counter}</span>
            </figcaption>
          </motion.figure>
        </div>
      </Container>
    </section>);

}