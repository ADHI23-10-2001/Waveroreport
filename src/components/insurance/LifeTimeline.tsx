import React from 'react';
import { motion } from 'framer-motion';
import { insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';

const { moments } = insuranceConfig;
const ease = [0.23, 1, 0.32, 1] as const;

export function LifeTimeline() {
  return (
    <section aria-labelledby="moments-heading" className="py-20 lg:py-28">
      <Container>
        <div className="max-w-[620px]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            <span className="label text-muted">Life moments</span>
          </div>
          <h2
            id="moments-heading"
            className="mt-5 font-display text-[28px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[34px] lg:text-[40px]">
            
            Life doesn&rsquo;t stand still. Neither should your coverage.
          </h2>
        </div>

        <ol className="mt-14 border-t border-ink/12">
          {moments.map((moment, index) =>
          <motion.li
            key={moment.index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: Math.min(index, 3) * 0.05, ease }}
            className="group grid grid-cols-12 items-center gap-4 border-b border-ink/12 py-7 lg:gap-8 lg:py-9">
            
              <div className="col-span-2 lg:col-span-1">
                <span className="label text-muted">{moment.index}</span>
              </div>

              <div className="col-span-10 lg:col-span-4">
                <h3 className="font-display text-[20px] font-medium leading-tight lg:text-[26px]">
                  {moment.title}
                </h3>
              </div>

              <div className="col-span-10 col-start-3 lg:col-span-4 lg:col-start-6">
                <p className="max-w-[42ch] text-[14px] leading-relaxed text-muted lg:text-[15px]">
                  {moment.copy}
                </p>
              </div>

              <div className="col-span-10 col-start-3 mt-3 lg:col-span-3 lg:col-start-10 lg:mt-0">
                {moment.image ?
              <div className="overflow-hidden rounded-[4px]">
                    <img
                  src={moment.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-[600ms] ease-premium group-hover:scale-[1.05] lg:aspect-square" />
                
                  </div> :

              <div className="flex aspect-[3/2] w-full items-center justify-center rounded-[4px] border border-dashed border-ink/20 lg:aspect-square">
                    <span className="label text-muted">Ongoing</span>
                  </div>
              }
              </div>
            </motion.li>
          )}
        </ol>
      </Container>
    </section>);

}