import React from 'react';
import { Container } from '../ui/Container';

interface Node {
  label: string;
  copy: string;
  position: string;
  dot: string;
  delay: string;
}

const nodes: Node[] = [
{
  label: 'Home',
  copy: 'Property & contents',
  position: 'left-1/2 top-0 -translate-x-1/2',
  dot: 'bg-lavender',
  delay: '0s'
},
{
  label: 'Life',
  copy: 'People & plans',
  position: 'left-0 top-1/2 -translate-y-1/2',
  dot: 'bg-lime',
  delay: '0.9s'
},
{
  label: 'Auto',
  copy: 'Everything you drive',
  position: 'right-0 top-1/2 -translate-y-1/2',
  dot: 'bg-accent',
  delay: '1.8s'
},
{
  label: 'Business',
  copy: "What you're building",
  position: 'bottom-0 left-1/2 -translate-x-1/2',
  dot: 'bg-ink',
  delay: '2.7s'
}];


export function ProtectionMap() {
  return (
    <section aria-labelledby="map-heading" className="border-y border-ink/10 py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              <span className="label text-muted">Connected protection</span>
            </div>
            <h2
              id="map-heading"
              className="mt-5 font-display text-[28px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[34px] lg:text-[40px]">
              
              One brand at the centre of everything you protect.
            </h2>
            <p className="mt-5 max-w-[400px] text-[15px] leading-relaxed text-muted">
              Your car, your home, your family, and your work are not separate lives. They should not
              be four separate accounts, four logins, and four different tones of voice.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
              {nodes.map((node) =>
              <li key={node.label} className="flex items-start gap-2.5">
                  <span
                  aria-hidden="true"
                  className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${node.dot}`} />
                
                  <span>
                    <span className="block text-[14px] font-medium">{node.label}</span>
                    <span className="block text-[13px] text-muted">{node.copy}</span>
                  </span>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div
              aria-hidden="true"
              className="relative mx-auto aspect-square w-[86%] max-w-[440px]">
              
              {/* connectors */}
              <span className="absolute left-1/2 top-[12%] h-[38%] w-px -translate-x-1/2 bg-ink/15" />
              <span className="absolute bottom-[12%] left-1/2 h-[38%] w-px -translate-x-1/2 bg-ink/15" />
              <span className="absolute left-[12%] top-1/2 h-px w-[38%] -translate-y-1/2 bg-ink/15" />
              <span className="absolute right-[12%] top-1/2 h-px w-[38%] -translate-y-1/2 bg-ink/15" />

              {/* rings */}
              <div className="absolute inset-[18%] rounded-full border border-dashed border-ink/15" />
              <div className="absolute inset-[30%] rounded-full border border-ink/10" />

              {/* centre */}
              <div className="absolute left-1/2 top-1/2 flex h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full bg-ink text-ivory">
                <span className="label">Wavero</span>
                <span className="label text-ivory/55">Cover</span>
              </div>

              {/* nodes */}
              {nodes.map((node) =>
              <div key={node.label} className={`absolute ${node.position} flex flex-col items-center gap-2`}>
                  <span className="relative flex h-3 w-3 items-center justify-center">
                    <span
                    className={`absolute inset-0 animate-node-pulse rounded-full ${node.dot}`}
                    style={{ animationDelay: node.delay }} />
                  
                    <span className={`h-1.5 w-1.5 rounded-full ${node.dot}`} />
                  </span>
                  <span className="label whitespace-nowrap text-ink">{node.label}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>);

}