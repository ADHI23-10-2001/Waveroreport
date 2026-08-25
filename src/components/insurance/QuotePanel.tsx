import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';
import { insuranceConfig } from '../../config/insurance.config';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { OrbitGraphic } from '../ui/OrbitGraphic';

const { quoteOptions } = insuranceConfig;
const ease = [0.23, 1, 0.32, 1] as const;

const steps = [
{ id: 1, question: 'What do you want to protect?' },
{ id: 2, question: 'Where are you located?' },
{ id: 3, question: "You're ready for the next step." }];


export function QuotePanel() {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);
  const [zip, setZip] = useState('');

  const canContinue = step === 1 ? selected !== null : zip.trim().length >= 3;
  const progress = step / steps.length * 100;

  return (
    <section id="quote" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-muted">How it works</span>
            </div>
            <h2
              id="how-it-works"
              className="mt-5 scroll-mt-24 font-display text-[28px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[34px] lg:text-[40px]">
              
              Let&rsquo;s get you covered.
            </h2>
            <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed text-muted">
              Three short steps, no jargon, nothing committed. This is a demonstration flow — we
              never ask for sensitive information here.
            </p>
            <OrbitGraphic label="NOVA" className="mt-12 hidden w-[240px] lg:block" />
          </div>

          <div className="lg:col-span-8">
            <div className="border border-ink/12 bg-ivory p-6 sm:p-9 lg:p-11">
              <div className="flex items-center justify-between">
                <span className="label text-accent">
                  {String(step).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                </span>
                <span className="label text-muted">Demo flow</span>
              </div>

              <div
                className="mt-4 h-[2px] w-full bg-ink/10"
                role="progressbar"
                aria-valuenow={step}
                aria-valuemin={1}
                aria-valuemax={steps.length}
                aria-label="Quote progress">
                
                <motion.div
                  className="h-full bg-accent"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.28, ease }} />
                
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease }}>
                  
                  <h3 className="mt-8 font-display text-[22px] font-medium leading-tight sm:text-[26px]">
                    {steps[step - 1].question}
                  </h3>

                  {step === 1 &&
                  <fieldset className="mt-7">
                      <legend className="sr-only">Choose what you want to protect</legend>
                      <div className="flex flex-wrap gap-2.5">
                        {quoteOptions.map((option) => {
                        const isActive = selected === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setSelected(option.id)}
                            aria-pressed={isActive}
                            className={`relative flex h-11 items-center gap-2.5 rounded-[4px] border px-5 text-[12px] font-semibold uppercase tracking-[0.12em] transition-[border-color,background-color,color] duration-200 ease-premium ${
                            isActive ?
                            'border-accent bg-accent/[0.06] text-ink' :
                            'border-ink/15 text-muted hover:border-ink/40 hover:text-ink'}`
                            }>
                            
                              <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ease-premium ${
                              isActive ? 'bg-lime' : 'bg-ink/20'}`
                              } />
                            
                              {option.label}
                            </button>);

                      })}
                      </div>
                    </fieldset>
                  }

                  {step === 2 &&
                  <div className="mt-7 max-w-[420px]">
                      <label htmlFor="zip" className="label text-muted">
                        ZIP code
                      </label>
                      <input
                      id="zip"
                      name="zip"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={5}
                      value={zip}
                      onChange={(e) => setZip(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="00000"
                      className="mt-3 w-full border-b border-ink/25 bg-transparent pb-3 font-display text-[28px] tracking-[0.06em] text-ink outline-none transition-colors duration-200 ease-premium placeholder:text-ink/20 focus:border-accent" />
                    
                      <p className="mt-3 text-[13px] text-muted">
                        Used only to show which options are available near you.
                      </p>
                    </div>
                  }

                  {step === 3 &&
                  <div className="mt-7">
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime">
                          <CheckIcon aria-hidden="true" className="h-3.5 w-3.5 text-ink" />
                        </span>
                        <p className="text-[15px] text-muted">Explore your coverage options.</p>
                      </div>
                      <dl className="mt-8 grid grid-cols-1 gap-px border border-ink/12 bg-ink/12 sm:grid-cols-2">
                        <div className="bg-ivory p-5">
                          <dt className="label text-muted">Protecting</dt>
                          <dd className="mt-2 font-display text-[20px] font-medium capitalize">
                            {quoteOptions.find((o) => o.id === selected)?.label ?? '—'}
                          </dd>
                        </div>
                        <div className="bg-ivory p-5">
                          <dt className="label text-muted">Location</dt>
                          <dd className="mt-2 font-display text-[20px] font-medium">
                            {zip || '—'}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  }
                </motion.div>
              </AnimatePresence>

              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ink/10 pt-7">
                {step < 3 ?
                <Button
                  variant="primary"
                  onClick={() => canContinue && setStep(step + 1)}
                  className={canContinue ? '' : 'pointer-events-none opacity-40'}>
                  
                    Continue
                  </Button> :

                <Button variant="dark" onClick={() => setStep(1)} withArrow={false}>
                    Start over
                  </Button>
                }
                {step > 1 &&
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="underline-link text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
                  
                    Back
                  </button>
                }
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>);

}