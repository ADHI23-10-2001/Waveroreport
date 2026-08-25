import React, { useEffect } from 'react';
import { insuranceConfig } from '../config/insurance.config';
import { NovaHeader } from '../components/insurance/NovaHeader';
import { NovaHero } from '../components/insurance/NovaHero';
import { TrustStrip } from '../components/insurance/TrustStrip';
import { CoverageExperience } from '../components/insurance/CoverageExperience';
import { QuotePanel } from '../components/insurance/QuotePanel';
import { ProtectionMap } from '../components/insurance/ProtectionMap';
import { LifeTimeline } from '../components/insurance/LifeTimeline';
import { FeatureStory } from '../components/insurance/FeatureStory';
import { WhyNova } from '../components/insurance/WhyNova';
import { CustomerStory } from '../components/insurance/CustomerStory';
import { FAQ } from '../components/insurance/FAQ';
import { BrandStatement } from '../components/insurance/BrandStatement';
import { FinalCTA } from '../components/insurance/FinalCTA';
import { NovaFooter } from '../components/insurance/NovaFooter';

export function InsuranceHomePage() {
  useEffect(() => {
    document.title = `${insuranceConfig.brand.name} — ${insuranceConfig.brand.tagline}`;
    const description = 'Explore modern insurance protection designed around real life.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, []);

  return (
    <div className="min-h-screen w-full bg-ivory">
      <a
        href="#coverage"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-[12px] focus:uppercase focus:tracking-[0.12em] focus:text-ivory">
        
        Skip to content
      </a>
      <NovaHeader />
      <main>
        <NovaHero />
        <TrustStrip />
        <CoverageExperience />
        <QuotePanel />
        <ProtectionMap />
        <LifeTimeline />
        <FeatureStory />
        <WhyNova />
        <CustomerStory />
        <FAQ />
        <BrandStatement />
        <FinalCTA />
      </main>
      <NovaFooter />
    </div>);

}