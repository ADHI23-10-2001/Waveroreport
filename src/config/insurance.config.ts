import type { InsuranceConfig } from '../types/insurance';

const IMG = {
  hero: "/c285aec3-e744-431e-a276-b28b2daf0f15.jpg",
  featureStory: "/67fd4e9d-42b2-4049-aa28-78454344d182.jpg",

  customerStory: "/e7d13054-caa2-49bc-867a-65e32fe94b19.jpg",

  finalCta: "/ba17f5a2-aae6-431a-a509-e58e1b8f2010.jpg",

  timelineCar: "/8cd36017-5dfb-4e73-8cae-99655d0084c7.jpg",

  timelineHome: "/cd6649ed-e565-46f7-9d50-8889ae076754.jpg",

  timelineFamily: "/a3222c69-3725-4c50-a6e7-6d97fd8a5bd9.jpg",

  timelineBusiness: "/f1e9385e-2b51-4360-8631-7615e0ca2797.jpg",

  coverageHome: "/9122932b-ecf1-49b8-ae2b-51f395e7dc02.jpg",

  coverageAuto: "/9648739f-1a06-4b2f-b9b7-c87a13b4395b.jpg"

};

export const images = IMG;

export const insuranceConfig: InsuranceConfig = {
  brand: {
    name: 'WAVERO REPORT',
    tagline: 'Protection, beautifully simple.',
    primaryColor: '#171717',
    accentColor: '#FF6B3D',
    secondaryAccent: '#A4FF4F'
  },
  nav: [
  { label: 'Auto', href: '#coverage' },
  { label: 'Home', href: '#coverage' },
  { label: 'Life', href: '#coverage' },
  { label: 'Business', href: '#coverage' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Support', href: '#faq' }],

  hero: {
    eyebrow: 'Protection, reimagined',
    headline: 'Protection for real life.',
    supporting:
    "Flexible insurance designed around your car, your home, your family, and the life you're building.",
    primaryCta: 'Get covered',
    secondaryCta: 'See how it works',
    image: IMG.hero,
    imageAlt: 'A couple loading bags into the back of their car outside a modern home at dusk',
    counter: '01 / 04'
  },
  trust: {
    label: 'Designed for real life',
    points: [
    { index: '01', label: 'Flexible options' },
    { index: '02', label: 'Simple digital experience' },
    { index: '03', label: 'Human support' },
    { index: '04', label: 'Coverage built around you' }]

  },
  coverage: [
  {
    id: 'home',
    title: 'Home',
    eyebrow: 'Property',
    description: 'Coverage for the place you call home.',
    detail:
    'From the structure to the everyday things inside it, protection that adjusts as your home changes.',
    image: IMG.coverageHome
  },
  {
    id: 'auto',
    title: 'Auto',
    eyebrow: 'Mobility',
    description: 'Protection that keeps you moving.',
    detail: 'Cover one car or the whole driveway, with options you can adjust any time.',
    image: IMG.coverageAuto
  },
  {
    id: 'life',
    title: 'Life',
    eyebrow: 'Family',
    description: 'Protection for the people and plans that matter.',
    detail: 'Straightforward term options, explained in plain language.'
  },
  {
    id: 'business',
    title: 'Business',
    eyebrow: 'Enterprise',
    description: "Protection for what you're building.",
    detail:
    'Built for independent operators and small teams — liability, property, and the essentials.'
  },
  {
    id: 'renters',
    title: 'Renters',
    eyebrow: 'Everyday',
    description: 'Simple protection for the things you own.',
    detail: 'Minutes to set up, easy to carry with you to the next place.'
  }],

  quoteOptions: [
  { id: 'auto', label: 'Auto' },
  { id: 'home', label: 'Home' },
  { id: 'life', label: 'Life' },
  { id: 'business', label: 'Business' },
  { id: 'renters', label: 'Renters' }],

  moments: [
  {
    index: '01',
    title: 'First car',
    copy: 'The first set of keys, and the first policy that has to make sense on its own.',
    image: IMG.timelineCar
  },
  {
    index: '02',
    title: 'New home',
    copy: 'A bigger address, a bigger question: what exactly is covered here?',
    image: IMG.timelineHome
  },
  {
    index: '03',
    title: 'Family',
    copy: 'More people depending on the plan, so the plan gets clearer.',
    image: IMG.timelineFamily
  },
  {
    index: '04',
    title: 'New business',
    copy: 'Your own thing, protected without the paperwork spiral.',
    image: IMG.timelineBusiness
  },
  {
    index: '05',
    title: "What's next",
    copy: 'Whatever it is, your coverage moves with you instead of starting over.'
  }],

  values: [
  {
    index: '01',
    title: 'Clear choices',
    copy: 'Options written in plain language, with the trade-offs shown up front instead of buried.'
  },
  {
    index: '02',
    title: 'Simple digital tools',
    copy: 'Review, adjust, and manage your protection from one place, on any device.'
  },
  {
    index: '03',
    title: 'Flexible protection',
    copy: 'Coverage that can be adjusted as your life changes, without starting from zero.'
  },
  {
    index: '04',
    title: 'Human help when it matters',
    copy: 'Real people to talk to for the moments a screen should not have to handle alone.'
  }],

  faq: [
  {
    question: 'What types of insurance can I explore?',
    answer:
    'Wavero Report brings auto, home, life, business, and renters protection into one place, so you can compare them side by side instead of across five different experiences.'
  },
  {
    question: 'How does the quote process work?',
    answer:
    'You tell us what you want to protect and where you are located. From there we show the options that fit, in plain language, before anything is committed.'
  },
  {
    question: 'Can I change my coverage later?',
    answer:
    'Yes. Coverage is designed to be adjusted as things change — a new car, a new address, a growing family — without rebuilding everything from scratch.'
  },
  {
    question: 'Can I get help choosing coverage?',
    answer:
    'Always. Every digital step has a human alternative, and you can ask a specialist to walk through the options with you before you decide.'
  },
  {
    question: 'Can I manage everything online?',
    answer:
    'Your documents, coverage details, and requests live in one account, available whenever you need them.'
  }],

  footer: {
    columns: [
    {
      title: 'Protection',
      links: ['Auto', 'Home', 'Life', 'Business', 'Renters']
    },
    {
      title: 'Company',
      links: ['How it works', 'Support', 'Contact']
    }],

    legal: ['Privacy', 'Terms', 'Accessibility'],
    copyright: '© 2026 Wavero Report. Fictional brand created for demonstration purposes.'
  }
};