export type Locale = 'id' | 'en';
export type SiteView = 'services' | 'engineering';
export type ThemeMode = 'light' | 'dark';

export type ProjectStatus = 'live' | 'preparing-demo' | 'planned';
export type ProjectAudience = 'services' | 'engineering' | 'both';
export type ProjectCategory = 'web-tool' | 'automation' | 'field-app' | 'systems';

export type ProjectIconKey =
  | 'bot'
  | 'database'
  | 'cpu'
  | 'shield'
  | 'bar-chart'
  | 'globe'
  | 'file-spreadsheet'
  | 'calendar'
  | 'folder-archive'
  | 'graduation-cap'
  | 'wrench';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: LocalizedText;
}

export interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
}

export interface ArchitectureStep {
  step: string;
  title: string;
  detail: string;
}

export interface PlaceholderSpec {
  badge: LocalizedText;
  headline: LocalizedText;
  scenario: LocalizedText;
  nextBuildItems: {
    id: string[];
    en: string[];
  };
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedText;
  iconKey: ProjectIconKey;
  subtitle: LocalizedText;
  category: ProjectCategory;
  audience: ProjectAudience;
  status: ProjectStatus;
  priority: number;
  repoUrl?: string;
  liveUrl?: string;
  techStack: string[];
  metrics: ProjectMetric[];
  highlights: {
    id: string[];
    en: string[];
  };
  problemStatement: LocalizedText;
  businessImpact: LocalizedText;
  screenshots?: ProjectScreenshot[];
  placeholderSpec?: PlaceholderSpec;
  architectureSolution: LocalizedText;
  architectureFlow: ArchitectureStep[];
}

export interface ServicePackage {
  id: string;
  tier: 'starter' | 'custom';
  title: LocalizedText;
  engagement: LocalizedText;
  problem: LocalizedText;
  deliverables: {
    id: string[];
    en: string[];
  };
  proofProjectIds: string[];
  proofLabels: LocalizedText[];
  icon: 'web' | 'data' | 'bot';
}

export interface PlannedDemoItem {
  id: string;
  iconKey: ProjectIconKey;
  title: LocalizedText;
  targetPath: string;
  benefit: LocalizedText;
  statusLabel: LocalizedText;
  todoItems: {
    id: string[];
    en: string[];
  };
}

export interface WorkflowStep {
  step: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
