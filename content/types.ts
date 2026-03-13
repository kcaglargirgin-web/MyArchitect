/**
 * Content model types for MyArchitect.
 * Single source of truth for topic taxonomy and section structure.
 */

export type DeploymentModel = 'on-prem' | 'cloud' | 'multicloud' | 'hybrid';
export type WorkloadType = 'batch' | 'stream' | 'real-time' | 'all';
export type NfrPriority = 'latency' | 'cost' | 'reliability' | 'scalability' | 'availability' | 'all';

export interface NfrImpact {
  scalability: string;
  reliability: string;
  availability: string;
  latency: string;
  cost: string;
}

export interface Tradeoff {
  win: string[];
  lose: string[];
}

export interface ToolItem {
  name: string;
  category: string;
  why: string;
}

/** Tech stack example for the collapsible "Tech stack example" block (2026, by deployment model, open source vs not). */
export interface TechStackExampleItem {
  name: string;
  category?: string;
  deploymentModels: DeploymentModel[];
  isOpenSource: boolean;
  note?: string;
}

export interface BlackboxView {
  ingress: string;
  egress: string;
  contract: string;
  state?: string;
  failureModes?: string[];
}

export interface SubtopicContent {
  id: string;
  title: string;
  whatItIs: string[];
  whyItExists: string[];
  blackboxView: BlackboxView;
  bestPractices: Record<DeploymentModel, string[]>;
  tools: ToolItem[];
  risksIfMissing: string[];
  tradeoffs: Tradeoff;
  nfrImpact: NfrImpact;
  antiPatterns: string[];
  guardrails: string[];
  /** Optional: 2026 tech stack examples (on-prem, cloud, etc.; open source vs not). Shown in collapsible block. */
  techStackExamples?: TechStackExampleItem[];
}

export interface MainTopic {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  subtopics: SubtopicContent[];
}

export interface TopicSummary {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  subtopicIds: string[];
}

export interface FilterState {
  deploymentModel: DeploymentModel | 'all';
  workload: WorkloadType;
  nfrPriority: NfrPriority;
}
