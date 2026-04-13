export type CaseStudy = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  metrics: string[];
  context: string;
  challenge: string;
  leadership: string;
  outcome: string;
  color: string;
  accent: string;
  visualLabel: string;
  role: string;
  company: string;
  markets: string;
  teamScope: string;
  keyValue: string;
  businessGoal: string;
  workstreams: string[];
  heroImage?: string;
  sourceLinks?: { label: string; href: string }[];
};

export const HEADSHOT_URL = 'https://drive.google.com/thumbnail?id=1Zn4bkXWpfOIQBA4s5EpkYv36ATECrtiE&sz=w1200';
export const RESUME_URL = 'https://drive.google.com/file/d/14v1ub-fGTHczojd3TPcUItRkZOAnUdXC/view';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/marcokidwell/';
export const EMAIL_URL = 'mailto:josemarcokidwell@gmail.com';

export const caseStudies: CaseStudy[] = [
  {
    id: 'lcdlf',
    eyebrow: 'Featured case study',
    title: 'La Casa de los Famosos México',
    subtitle: 'Turning a major entertainment launch into a subscription, retention, and monetization engine.',
    metrics: ['56% of total streaming hours', '107% above subscription target', '86% retention', '200% sales growth'],
    context:
      'This launch had to do much more than generate awareness. The goal was to convert a high-visibility entertainment property into a real streaming and monetization driver across ViX, with a clear offer around AVOD, SVOD, 24/7 access, and premium upsell.',
    challenge:
      'The campaign required tight coordination across programming, sales, production, digital, PR, owned channels, and the platform itself. I also had to support a launch model that balanced free access, paid conversion, advertiser integration, social amplification, and churn mitigation.',
    leadership:
      'I led the go-to-market structure, cross-functional launch planning, and commercialization approach across broadcast, streaming, digital, and promotional touchpoints. The strategy included promo architecture, platform messaging, social and PR rollout, and advertiser-facing value creation.',
    outcome:
      'The result became one of the strongest business stories in platform history. The launch drove a dominant share of streaming hours, exceeded subscription targets, held retention, and created major ad growth through new monetization formats and a high-engagement 24/7 viewing model.',
    color: 'from-fuchsia-600/30 via-rose-500/20 to-orange-400/20',
    accent: 'bg-fuchsia-500',
    visualLabel: 'LCDLF key art',
    role: 'Director of Content Marketing',
    company: 'TelevisaUnivision / ViX',
    markets: 'Mexico, US, LATAM',
    teamScope: '300-person organization',
    keyValue: 'Commercialization + launch leadership',
    businessGoal:
      'Turn a tentpole content launch into a meaningful driver of subscriptions, retention, monetization, and cross-platform audience momentum.',
    workstreams: [
      'Go-to-market strategy',
      'Cross-functional launch planning',
      'Sales and monetization coordination',
      'Broadcast, streaming, digital, and experiential alignment'
    ],
    heroImage: 'https://drive.google.com/thumbnail?id=13RcymvpqXe1UMzeS_ORKSvnhEOq3g1xU&sz=w1600',
    sourceLinks: [
      { label: 'LCDLF strategy deck', href: 'https://docs.google.com/presentation/d/1uqiYoNExHU8E862lD6Q-7V15K0-xWHb_/edit' },
      { label: 'LCDLF learnings PDF', href: 'https://drive.google.com/file/d/1G9sVhnQlnlKE_PW8QAFHgTHCPTkzFGVL/view' },
      { label: 'LCDLF key art folder', href: 'https://drive.google.com/drive/folders/1xQmtemNUv4GY9KqBiZGYf_bZE8ORvGt8' }
    ]
  },
  {
    id: 'vix-micro',
    eyebrow: 'Growth launch case study',
    title: 'ViX Micro',
    subtitle: 'Building awareness, adoption, and momentum around a new micro-content product.',
    metrics: ['75K average daily users at soft launch', '55 interviews', '+25.7B estimated impressions', '100M upper funnel impressions'],
    context:
      'ViX Micro needed more than a product launch. The opportunity was to introduce a new short-form content behavior inside the platform while building awareness, usage, and repeat engagement across Mexico and the US.',
    challenge:
      'The launch required a true 360 approach: house ads, linear, OOH, social, PR, CRM, creators, platform hero placements, events, and always-on performance marketing. I also had to think beyond launch day and plan for soft launch, hard launch, and maintenance.',
    leadership:
      'I helped shape a launch model that connected media, communications, PR, CRM, digital content, and platform promotion into one system. The work included event strategy, audience education, title promotion, influencer activation, and ongoing optimization based on content performance.',
    outcome:
      'The result created a stronger foundation for product awareness and content adoption, with strong media scale, broad PR coverage, creator amplification, and meaningful user activity around the ViX Micro experience.',
    color: 'from-cyan-500/25 via-sky-500/20 to-indigo-500/20',
    accent: 'bg-cyan-400',
    visualLabel: 'ViX Micro launch visual',
    role: 'Director of Content Marketing',
    company: 'TelevisaUnivision / ViX',
    markets: 'Mexico, US',
    teamScope: 'Cross-functional hard launch',
    keyValue: 'Product launch + growth marketing',
    businessGoal:
      'Launch and scale a new micro-content experience by driving awareness, trial, repeat usage, and stronger market understanding of the product.',
    workstreams: [
      'Launch strategy and maintenance planning',
      'OOH, TV, digital, and CRM alignment',
      'PR and communicator strategy in MX and US',
      'Performance marketing and audience optimization'
    ],
    heroImage: 'https://drive.google.com/thumbnail?id=1sLJTi7Y2EBkXdy_Yw5TAfFUMLzlC4vjL&sz=w1600',
    sourceLinks: [
      { label: 'ViX Micro post-mortem deck', href: 'https://docs.google.com/presentation/d/1pzkj2VUczJsDIvhkbpV1KKtrTOyyBuSA/edit' },
      { label: 'ViX Micro PDF', href: 'https://drive.google.com/file/d/1VTIxJUkN1dUqr-LEE3zHEZnhsK6I2Zze/view' },
      { label: 'ViX Micro assets folder', href: 'https://drive.google.com/drive/folders/1zXeGrZt1l_ujMa6X9ulAQuL2ZfHhoz4V' }
    ]
  },
  {
    id: 'qelm',
    eyebrow: 'AI-enabled campaign',
    title: '¿Quién es La Máscara?',
    subtitle: 'Using AI-enabled creative production to modernize campaign execution and scale visual output.',
    metrics: ['AI-led campaign production', 'Hybrid live-action + GenAI workflow', 'Key art system', 'National promo rollout'],
    context:
      'This campaign became a strong proof point for how AI could support speed, experimentation, and creative scale inside a large multiplatform marketing organization.',
    challenge:
      'The challenge was not just generating visuals. I needed a workflow that could support ideation, storyboarding, approvals, hybrid production, and final delivery in a way that still felt usable inside a real operating environment.',
    leadership:
      'I helped push AI from a conceptual tool into an applied marketing workflow. That meant connecting creative ambition with production realities, campaign timelines, and an operating model the team could actually use.',
    outcome:
      'The work helped position AI as a practical part of campaign development and gave us a stronger way to think about speed, scale, and experimentation in the marketing process.',
    color: 'from-amber-500/25 via-orange-500/20 to-red-500/20',
    accent: 'bg-amber-400',
    visualLabel: 'QELM key art',
    role: 'Director of Content Marketing',
    company: 'TelevisaUnivision / ViX',
    markets: 'Mexico',
    teamScope: 'AI-enabled campaign system',
    keyValue: 'Creative innovation + workflow modernization',
    businessGoal:
      'Show how AI-enabled creative production could accelerate campaign development while supporting more scalable visual storytelling.',
    workstreams: [
      'Prompt and visual development',
      'Hybrid production and post-production workflow',
      'National promo rollout',
      'Creative experimentation inside a live marketing environment'
    ],
    heroImage: 'https://drive.google.com/thumbnail?id=1APcBY8rFB-JQnd958r0d3vnffwgSkaQQ&sz=w1600',
    sourceLinks: [
      { label: 'QELM folder', href: 'https://drive.google.com/drive/folders/1VXOoHW0n_c9PKggNZE93GWFwfflBx4k0' },
      { label: 'QELM key art', href: 'https://drive.google.com/file/d/1APcBY8rFB-JQnd958r0d3vnffwgSkaQQ/view' }
    ]
  }
];

export const gallery = [
  'LCDLF reveal assets',
  'ViX Micro launch visuals',
  'QELM key art',
  'NFL partnership campaign',
  'World Cup promo rollout',
  'Broadcast and OOH execution'
];

export const categories = [
  'Retail: Walmart, American Express Shop Small',
  'Consumer and Beverage: Diageo, Red Cola, Nescafé',
  'Telecommunications and Financial Services: Izzi, Sura',
  'Automotive: Volkswagen, Audi, Renault',
  'Media and Entertainment: ViX, TelevisaUnivision, FIFA, NFL'
];

export function getCaseStudyById(id: string) {
  return caseStudies.find((study) => study.id === id);
}
