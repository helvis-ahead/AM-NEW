export type Language = 'en' | 'lv';

export interface ServiceItem {
  id: string;
  iconName: string;
  badge: string;
  title: Record<Language, string>;
  shortDesc: Record<Language, string>;
  fullDesc: Record<Language, string>;
  deliverables: Record<Language, string[]>;
  metrics: { label: Record<Language, string>; value: string }[];
  techStack: string[];
  gradient: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: Record<Language, string>;
  market: string;
  tag: string;
  challenge: Record<Language, string>;
  solution: Record<Language, string>;
  results: {
    roas: string;
    cpaReduction: string;
    revenueLift: string;
    timeframe: string;
  };
  metricsBreakdown: {
    beforeRoas: number;
    afterRoas: number;
    beforeCpa: string;
    afterCpa: string;
    monthlyAdSpend: string;
  };
  quote: Record<Language, string>;
  author: string;
  authorRole: string;
}

export interface AuditSubmission {
  url: string;
  email: string;
  name: string;
  phone?: string;
  monthlySpend: string;
  primaryGoal: string;
  currentChallenges: string[];
}

export interface PricingPlan {
  id: string;
  name: Record<Language, string>;
  tierBadge?: string;
  adSpendRange: string;
  price: string;
  period: Record<Language, string>;
  description: Record<Language, string>;
  features: Record<Language, string[]>;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  rating: number;
  content: Record<Language, string>;
  resultsHighlight: string;
}
