export interface Coverage {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  image?: string;
}

export interface QuoteOption {
  id: string;
  label: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TrustPoint {
  index: string;
  label: string;
}

export interface LifeMoment {
  index: string;
  title: string;
  copy: string;
  image?: string;
}

export interface ValuePoint {
  index: string;
  title: string;
  copy: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface InsuranceConfig {
  brand: {
    name: string;
    tagline: string;
    primaryColor: string;
    accentColor: string;
    secondaryAccent: string;
  };
  nav: NavItem[];
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    counter: string;
  };
  trust: {
    label: string;
    points: TrustPoint[];
  };
  coverage: Coverage[];
  quoteOptions: QuoteOption[];
  moments: LifeMoment[];
  values: ValuePoint[];
  faq: FAQItem[];
  footer: {
    columns: {title: string;links: string[];}[];
    legal: string[];
    copyright: string;
  };
}