export type MediaOrientation = 'landscape' | 'portrait' | 'mobile' | 'diagram' | 'square';

export type ProjectAnimationType =
  | 'graph-converge'
  | 'pixel-reveal'
  | 'noise-to-clarity'
  | 'workflow-sequence'
  | 'blockchain-assemble'
  | 'search-align'
  | 'water-ripple';

export type ProjectLayoutVariant =
  | 'featured-graph'
  | 'featured-mobile'
  | 'featured-imaging'
  | 'worklet-flow'
  | 'ledger-blocks'
  | 'search-index'
  | 'compact-video';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  orientation: MediaOrientation;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  caption?: string;
}

export interface VideoAsset {
  src: string;
  poster?: string;
  title: string;
  caption: string;
  aspectClass?: string;
}

export interface MetricResult {
  label: string;
  value: string;
  context?: string;
}

export interface DatasetMetricGroup {
  datasetName: string;
  algorithm: string;
  setting: string;
  metrics: MetricResult[];
}

export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  detail: string;
}

export interface ProjectLinks {
  googleSitesUrl?: string;
  researchUrl?: string;
  documentationUrl?: string;
  githubUrl?: string;
}

export interface ProjectEntry {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  featured: boolean;
  order: number;
  layoutVariant: ProjectLayoutVariant;
  animationType: ProjectAnimationType;
  statusBadge: string;
  summary: string;
  mediaDir: string;
  /** Single primary image per project */
  heroImage: MediaAsset;
  /** Optional compact video demo (used by Project 07) */
  videoDemo?: VideoAsset;
  links: ProjectLinks;
  caseStudy: {
    intro: string;
    problemStatement: string;
    proposedSolution: string;
    architectureNodes: ArchitectureNode[];
    keyFeatures: string[];
    technologies: string[];
    experimentalResults?: {
      label: string;
      disclaimer: string;
      metrics: MetricResult[];
      datasetGroups?: DatasetMetricGroup[];
    };
    individualRole?: string;
  };
}

export interface SkillItem {
  name: string;
  origin: 'resume' | 'project';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface EducationEntry {
  institution: string;
  location: string;
  degree: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  date: string;
}

export interface AchievementEntry {
  title: string;
  context: string;
  description: string;
}

export interface PortfolioConfig {
  identity: {
    name: string;
    monogram: string;
    role: string;
    university: string;
    degree: string;
    duration: string;
    cgpa: string;
    location: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    values: string[];
  };
  contact: {
    heading: string;
    subheading: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string;
  };
  education: EducationEntry[];
  achievements: AchievementEntry[];
  certifications: CertificationEntry[];
  skillGroups: SkillGroup[];
  projects: ProjectEntry[];
}
