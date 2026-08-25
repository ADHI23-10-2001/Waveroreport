import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';

const { faq } = insuranceConfig;
const ease = [0.23, 1, 0.32, 1] as const;

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-muted">Support</span>
            </div>
            <h2 className="mt-5 font-display text-[28px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[34px] lg:text-[40px]">
              Questions, answered plainly.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="border-t border-ink/12">
              {faq.map((item, index) => {
                const isOpen = open === index;
                return (
                  <li key={item.question} className="border-b border-ink/12">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        id={`faq-button-${index}`}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left">
                        
                        <span className="font-display text-[17px] font-medium leading-snug lg:text-[19px]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="relative h-4 w-4 shrink-0">
                          
                          <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-ink" />
                          <span
                            className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-ink transition-transform duration-200 ease-premium ${
                            isOpen ? 'scale-y-0' : 'scale-y-100'}`
                            } />
                          
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen &&
                      <motion.div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease }}
                        className="overflow-hidden">
                        
                          <p className="max-w-[60ch] pb-6 pr-8 text-[14px] leading-relaxed text-muted lg:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      }
                    </AnimatePresence>
                  </li>);

              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>);

}