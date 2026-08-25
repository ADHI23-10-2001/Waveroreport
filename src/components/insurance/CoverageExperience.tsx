import React, { useState } from 'react';
import { ArrowUpRightIcon } from 'lucide-react';
import { insuranceConfig } from '../../config/insurance.config';
import type { Coverage } from '../../types/insurance';
import { Container } from '../ui/Container';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

const { coverage } = insuranceConfig;

const byId = (id: string) => coverage.find((c) => c.id === id) as Coverage;

interface TileProps {
  item: Coverage;
  onOpen: (item: Coverage) => void;
  className?: string;
  tone: 'ivory' | 'lavender' | 'dark' | 'white';
  marker: string;
  size?: 'lg' | 'md' | 'sm';
  children?: React.ReactNode;
}

const tones: Record<TileProps['tone'], string> = {
  ivory: 'bg-[#F1EBE1] text-ink',
  lavender: 'bg-lavender text-ink',
  dark: 'bg-charcoal text-ivory',
  white: 'bg-white text-ink'
};

function Tile({ item, onOpen, className = '', tone, marker, size = 'md', children }: TileProps) {
  const dark = tone === 'dark';
  const titleSize =
  size === 'lg' ? 'text-[30px] lg:text-[38px]' : size === 'md' ? 'text-[24px]' : 'text-[22px]';

  return (
    <article
      className={`group relative flex h-full min-h-[230px] w-full flex-col overflow-hidden rounded-[4px] p-6 text-left transition-transform duration-300 ease-premium hover:-translate-y-[3px] lg:p-7 ${tones[tone]} ${className}`}>
      
      <div className="flex w-full items-start justify-between gap-4">
        <span className={`label ${dark ? 'text-ivory/55' : 'text-muted'} flex items-center gap-2`}>
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${marker}`} />
          {item.eyebrow}
        </span>
        <ArrowUpRightIcon
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ease-premium group-hover:-translate-y-1 group-hover:translate-x-1 ${
          dark ? 'text-ivory/70' : 'text-ink/50'}`
          } />
        
      </div>

      <h3
        className={`mt-6 font-display font-semibold leading-[1.05] tracking-[-0.01em] ${titleSize}`}>
        
        <button
          type="button"
          onClick={() => onOpen(item)}
          className="text-left after:absolute after:inset-0 after:content-['']">
          
          {item.title}
          <span className="sr-only"> coverage — open details</span>
        </button>
      </h3>
      <p
        className={`mt-2 max-w-[34ch] text-[14px] leading-relaxed ${
        dark ? 'text-ivory/70' : 'text-muted'}`
        }>
        
        {item.description}
      </p>

      <div className="mt-auto w-full pt-6">{children}</div>
    </article>);

}

export function CoverageExperience() {
  const [active, setActive] = useState<Coverage | null>(null);

  return (
    <section id="coverage" className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[560px]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-muted">Coverage</span>
            </div>
            <h2 className="mt-5 font-display text-[28px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[34px] lg:text-[42px]">
              One place.
              <br />
              Everyday protection.
            </h2>
          </div>
          <p className="max-w-[360px] text-[15px] leading-relaxed text-muted">
            Five kinds of cover, built on the same clear language and the same simple tools. Select
            any one to see what it includes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-12 lg:mt-14">
          <Tile
            item={byId('home')}
            onOpen={setActive}
            tone="lavender"
            marker="bg-ink/40"
            size="lg"
            className="sm:col-span-7 sm:row-span-2">
            
            <div className="overflow-hidden rounded-[4px]">
              <img
                src={byId('home').image}
                alt="The exterior corner of a modern home with warm wood cladding"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-[600ms] ease-premium group-hover:scale-[1.04]" />
              
            </div>
          </Tile>

          <Tile
            item={byId('auto')}
            onOpen={setActive}
            tone="white"
            marker="bg-accent"
            className="sm:col-span-5">
            
            <div className="overflow-hidden rounded-[4px]">
              <img
                src={byId('auto').image}
                alt="A modern car parked on an empty coastal road at dawn"
                loading="lazy"
                className="aspect-[3/2] w-full object-cover transition-transform duration-[600ms] ease-premium group-hover:scale-[1.04]" />
              
            </div>
          </Tile>

          <Tile
            item={byId('life')}
            onOpen={setActive}
            tone="ivory"
            marker="bg-lime"
            className="sm:col-span-5">
            
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
              <span className="label text-muted">Term options</span>
            </div>
          </Tile>

          <Tile
            item={byId('business')}
            onOpen={setActive}
            tone="dark"
            marker="bg-lime"
            className="sm:col-span-8">
            
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-ivory/20" />
              <span className="label text-ivory/55">Liability · Property</span>
            </div>
          </Tile>

          <Tile
            item={byId('renters')}
            onOpen={setActive}
            tone="white"
            marker="bg-ink/30"
            size="sm"
            className="sm:col-span-4">
            
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
              <span className="label text-muted">Minutes to set up</span>
            </div>
          </Tile>
        </div>
      </Container>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active ? `${active.title} protection` : ''}>
        
        {active &&
        <div>
            <p className="label text-accent">{active.eyebrow}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink">{active.description}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{active.detail}</p>
            <div className="mt-7 border-t border-ink/10 pt-6">
              <Button as="a" href="#quote" onClick={() => setActive(null)}>
                Get covered
              </Button>
            </div>
          </div>
        }
      </Modal>
    </section>);

}