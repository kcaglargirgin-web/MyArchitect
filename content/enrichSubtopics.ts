import type {
  BlackboxView,
  DeploymentModel,
  MainTopic,
  NfrImpact,
  SubtopicContent,
  ToolItem,
  Tradeoff,
} from './types';

type Category =
  | 'interface'
  | 'streaming'
  | 'data'
  | 'storage'
  | 'ai'
  | 'security'
  | 'observability'
  | 'network'
  | 'orchestration'
  | 'compute'
  | 'general';

function inferCategory(topicTitle: string, subtopicTitle: string): Category {
  const t = `${topicTitle} ${subtopicTitle}`.toLowerCase();
  if (/(rest|grpc|graphql|websocket|webhook|gateway|api|idempotency|rate limit|a2a|mcp)/.test(t)) return 'interface';
  if (/(stream|event|cdc|queue|topic|dlq|bus|real-time)/.test(t)) return 'streaming';
  if (/(sql|transform|mdm|contract|catalog|lineage|quality|mesh|fabric|federation|virtualization|olap)/.test(t)) return 'data';
  if (/(warehouse|lake|lakehouse|store|cache|db|database|shard|replication|partition|ods|odl|mart)/.test(t)) return 'storage';
  if (/(model|inference|embedding|rag|agent|feature|reasoning|guardrail|evaluation|training|fine tuning)/.test(t)) return 'ai';
  if (/(iam|rbac|jwt|mtls|oauth|opa|mfa|oidc|saml|sso|zero trust|waf|secret|kms|masking|pii)/.test(t)) return 'security';
  if (/(metrics|logs|telemetry|tracing|alert|health|retry|failover|backup|circuit)/.test(t)) return 'observability';
  if (/(network|vpn|vpc|dns|cdn|edge|vlan|segmentation|east-west|service discovery)/.test(t)) return 'network';
  if (/(workflow|orchestration|kubernetes|docker|release|policy automation|registries|artifactory)/.test(t)) return 'orchestration';
  if (/(compute|serverless|container|auto-scaling|gpu|stateless|batch processing|stream processing)/.test(t)) return 'compute';
  return 'general';
}

function exampleByCategory(category: Category): string {
  switch (category) {
    case 'interface':
      return 'public API requests from mobile/web clients';
    case 'streaming':
      return 'transaction, clickstream, or IoT events flowing continuously';
    case 'data':
      return 'raw operational data transformed into analytics-ready datasets';
    case 'storage':
      return 'high-volume records persisted for transactional and analytical access';
    case 'ai':
      return 'LLM prompts, embeddings, model outputs, and feedback loops';
    case 'security':
      return 'identity checks, token validation, and policy enforcement decisions';
    case 'observability':
      return 'metrics, logs, traces, and alert signals from production systems';
    case 'network':
      return 'service-to-service traffic and external connectivity flows';
    case 'orchestration':
      return 'workflow tasks coordinated across multiple systems';
    case 'compute':
      return 'workloads executed under changing demand and resource constraints';
    default:
      return 'modular capabilities with clear boundaries and contracts';
  }
}

function generatedWhat(topicTitle: string, subtopicTitle: string, category: Category): string[] {
  return [
    `${subtopicTitle} in ${topicTitle} defines a modular capability with clear boundaries and ownership.`,
    `It should be implemented as a black box: internal logic can evolve, while ingress/egress and contract remain stable.`,
    `Practical example: ${exampleByCategory(category)}.`,
  ];
}

function generatedWhy(subtopicTitle: string, category: Category): string[] {
  const common = [
    `It exists to solve a repeated architecture problem without coupling consumers to implementation details.`,
    `It improves team autonomy: teams can change internals of ${subtopicTitle} while honoring a stable contract.`,
  ];
  if (category === 'streaming') {
    return [
      ...common,
      'It is especially valuable when latency matters and data must be processed continuously, not in delayed batches.',
    ];
  }
  if (category === 'security') {
    return [
      ...common,
      'It reduces risk by making security and policy checks explicit, testable, and auditable at the boundary.',
    ];
  }
  if (category === 'ai') {
    return [
      ...common,
      'It enables controlled iteration on models/prompts while protecting quality, safety, and user trust.',
    ];
  }
  return [
    ...common,
    'It reduces change risk by making dependencies explicit and versionable.',
  ];
}

function generatedBlackbox(category: Category, subtopicTitle: string): BlackboxView {
  const base: BlackboxView = {
    ingress: 'Inputs enter through explicit ports (API calls, events, files, or scheduled jobs) with validation at the boundary.',
    egress: 'Outputs leave through defined channels (responses, events, datasets, or actions) with documented semantics.',
    contract: 'Interface contract is explicit and versioned (OpenAPI/AsyncAPI, schema definitions, or policy rules).',
    state: 'Internal state is encapsulated and not relied on by external consumers.',
    failureModes: ['Schema/version mismatch', 'Timeouts and transient retries', 'Partial downstream failure or backpressure'],
  };

  if (category === 'streaming') {
    return {
      ...base,
      ingress: 'Events enter from brokers/connectors with ordering and partitioning rules.',
      egress: 'Processed events fan out to streams, materialized views, alerts, or downstream services.',
      contract: 'Message schema + delivery semantics (at-least-once/exactly-once) are explicitly defined.',
      failureModes: ['Consumer lag and backpressure', 'Out-of-order/late events', 'Broker partition or connector failures'],
    };
  }
  if (category === 'interface') {
    return {
      ...base,
      ingress: 'Requests enter via API endpoints, gateway routes, or callbacks with auth, throttling, and validation.',
      egress: 'Responses or events are returned with clear status semantics and error contracts.',
      contract: 'API specs and versioning policy define payloads, status codes, and backward compatibility.',
      failureModes: ['Contract drift between clients and server', 'Rate-limit breaches', 'Upstream timeout cascades'],
    };
  }
  if (category === 'ai') {
    return {
      ...base,
      ingress: 'Inputs include prompts, context, features, and policy constraints before inference.',
      egress: 'Outputs include predictions/responses, confidence signals, and evaluation telemetry.',
      contract: 'Prompt/template structure, model interface, safety policy, and evaluation thresholds are explicit.',
      failureModes: ['Prompt/context quality issues', 'Model drift or quality regression', 'Policy violations or unsafe outputs'],
    };
  }
  if (category === 'security') {
    return {
      ...base,
      ingress: 'Identity claims, tokens, and access requests enter through authenticated and authorized boundaries.',
      egress: 'Allow/deny decisions, masked outputs, and audit records are emitted consistently.',
      contract: 'Policy definitions and identity schema define who can do what under which conditions.',
      failureModes: ['Token misconfiguration', 'Policy gaps/over-permissive rules', 'Audit blind spots'],
    };
  }

  return {
    ...base,
    contract: `${subtopicTitle} contract is explicit and versioned (schemas/APIs/events/policies).`,
  };
}

function generatedBestPractices(subtopicTitle: string, category: Category): Record<DeploymentModel, string[]> {
  const emphasis =
    category === 'security'
      ? 'enforce identity and policy at every boundary'
      : category === 'streaming'
        ? 'monitor lag, throughput, and ordering continuously'
        : category === 'ai'
          ? 'track quality and safety metrics in production'
          : 'treat contracts and observability as first-class';

  return {
    'on-prem': [
      `Run ${subtopicTitle} with clear capacity, patching, and failure-domain planning.`,
      `Prefer repeatable platform standards and ${emphasis}.`,
      'Define RPO/RTO, backup, and rollback procedures before production cutover.',
    ],
    cloud: [
      `Use managed capabilities for ${subtopicTitle} where they reduce operational toil and improve resilience.`,
      `Scale automatically and control cost with explicit quotas, tags, and SLO-driven tuning.`,
      `Keep contracts portable so cloud-specific optimizations do not create lock-in at the interface boundary.`,
    ],
    multicloud: [
      `Standardize APIs/schemas/policies for ${subtopicTitle} across providers.`,
      'Avoid embedding provider-specific assumptions in core paths; isolate them behind adapters.',
      'Centralize identity, observability, and governance to reduce cross-cloud operational drift.',
    ],
    hybrid: [
      `Use one contract model for ${subtopicTitle} across on-prem and cloud.`,
      'Design for network latency and partial connectivity between environments.',
      'Keep ownership, runbooks, and escalation paths explicit for cross-environment incidents.',
    ],
  };
}

function generatedTools(category: Category): ToolItem[] {
  if (category === 'interface') {
    return [
      { name: 'OpenAPI/AsyncAPI + contract tests', category: 'Contract', why: 'Prevents breaking interface changes and keeps producers/consumers aligned.' },
      { name: 'API gateway / service proxy', category: 'Control plane', why: 'Centralizes auth, throttling, routing, and policy enforcement.' },
      { name: 'Distributed tracing', category: 'Observability', why: 'Pinpoints where request paths fail or degrade across service boundaries.' },
    ];
  }
  if (category === 'streaming') {
    return [
      { name: 'Event broker + schema registry', category: 'Messaging', why: 'Decouples producers/consumers while keeping event contracts safe and versioned.' },
      { name: 'Stream processing engine', category: 'Compute', why: 'Handles real-time transforms, windows, and stateful stream logic.' },
      { name: 'Lag/throughput monitoring stack', category: 'Reliability', why: 'Detects backpressure and consumer issues before SLA impact.' },
    ];
  }
  if (category === 'ai') {
    return [
      { name: 'Model registry + experiment tracking', category: 'ML lifecycle', why: 'Improves reproducibility, governance, and controlled promotions.' },
      { name: 'Inference serving/runtime stack', category: 'Serving', why: 'Provides scalable low-latency model execution with rollout controls.' },
      { name: 'Evaluation + guardrail framework', category: 'Quality & safety', why: 'Protects production quality and policy compliance over time.' },
    ];
  }
  if (category === 'security') {
    return [
      { name: 'Identity provider + federation', category: 'Access', why: 'Standardizes authentication and trust across systems and teams.' },
      { name: 'Policy engine', category: 'Authorization', why: 'Makes access decisions explicit, testable, and auditable.' },
      { name: 'Secrets/KMS management', category: 'Cryptography', why: 'Prevents credential sprawl and enforces secure key handling.' },
    ];
  }
  if (category === 'observability') {
    return [
      { name: 'OpenTelemetry + metrics/logs/traces backend', category: 'Telemetry', why: 'Gives end-to-end visibility and correlation for failures.' },
      { name: 'Alerting and incident tooling', category: 'Operations', why: 'Turns telemetry into actionable, prioritized response workflows.' },
      { name: 'SLO/error-budget dashboards', category: 'Reliability governance', why: 'Aligns engineering effort with business reliability goals.' },
    ];
  }
  return [
    { name: 'Contract and schema governance', category: 'Design quality', why: 'Keeps interface expectations stable while internals evolve.' },
    { name: 'Policy and security controls at boundaries', category: 'Governance', why: 'Reduces risk and ensures compliance-by-design.' },
    { name: 'Telemetry and runtime diagnostics', category: 'Operations', why: 'Enables fast detection, triage, and recovery when failures occur.' },
  ];
}

function generatedRisks(subtopicTitle: string): string[] {
  return [
    `${subtopicTitle} is implemented inconsistently across teams, causing integration friction and unpredictable behavior.`,
    'Contracts become implicit or stale, so changes break downstream consumers unexpectedly.',
    'Operational visibility is weak, increasing MTTR and making governance/compliance audits difficult.',
  ];
}

function generatedTradeoff(): Tradeoff {
  return {
    win: [
      'Clear ownership and faster local change within well-defined boundaries.',
      'Lower integration risk through explicit contracts and versioning discipline.',
      'Better reliability posture via standardized observability and guardrails.',
    ],
    lose: [
      'Upfront design/governance overhead (contract reviews, testing, version lifecycle).',
      'Potential latency and cost increase from additional boundaries or hops.',
      'Need for platform standards to avoid fragmentation across teams.',
    ],
  };
}

function generatedNfr(category: Category): NfrImpact {
  if (category === 'streaming') {
    return {
      scalability: 'Scales horizontally with partitioning and consumer groups; capacity planning needed for peaks.',
      reliability: 'High when retries, idempotency, and replay are designed explicitly.',
      availability: 'Improves with multi-zone brokers and consumer failover strategies.',
      latency: 'Low (near real-time) when lag is controlled and processing stays lightweight.',
      cost: 'Can be higher due to always-on infrastructure and retention/storage footprint.',
    };
  }
  if (category === 'security') {
    return {
      scalability: 'Policy and identity services must scale centrally without becoming bottlenecks.',
      reliability: 'Strong when authZ/authN paths are redundant and token lifecycles are robust.',
      availability: 'Critical-path dependency; outages in security control planes impact all workloads.',
      latency: 'Adds boundary checks; optimize token verification and policy evaluation paths.',
      cost: 'Governance tooling adds cost but materially lowers breach/compliance risk exposure.',
    };
  }
  if (category === 'ai') {
    return {
      scalability: 'Inference and feature/context pipelines must scale with concurrency and model size.',
      reliability: 'Requires quality monitoring, fallback behavior, and controlled rollout practices.',
      availability: 'Depends on model serving, vector stores, and upstream context dependencies.',
      latency: 'Sensitive to model size, retrieval depth, and prompt/context assembly strategy.',
      cost: 'Can be significant (compute + model/API spend); optimize via routing/caching/quantization.',
    };
  }
  return {
    scalability: 'Scales well when boundaries remain stateless where possible and contracts are stable.',
    reliability: 'Improves with explicit retries, idempotency, and failure isolation at module boundaries.',
    availability: 'Driven by deployment topology, redundancy, and operational maturity.',
    latency: 'Boundary checks add small overhead, but predictable contracts reduce systemic delays.',
    cost: 'Moderate governance/operations overhead; often offset by lower incident and change-failure cost.',
  };
}

function generatedAntiPatterns(subtopicTitle: string): string[] {
  return [
    `Treating ${subtopicTitle} as an ad-hoc implementation detail instead of a governed capability.`,
    'Skipping versioning and compatibility testing for interface or schema changes.',
    'Relying on implicit behavior instead of explicit contracts, ownership, and runbooks.',
  ];
}

function generatedGuardrails(): string[] {
  return [
    'Contract-first design with compatibility checks in CI.',
    'SLOs plus mandatory telemetry (metrics, logs, traces) for every module boundary.',
    'Policy-as-code and security controls enforced consistently at ingress/egress.',
  ];
}

function hasGenericWhat(st: SubtopicContent): boolean {
  return st.whatItIs.length <= 1 && st.whatItIs[0]?.toLowerCase().includes('this concept defines');
}
function hasGenericWhy(st: SubtopicContent): boolean {
  return st.whyItExists.length <= 1 && st.whyItExists[0]?.toLowerCase().includes('specific design or operational need');
}
function hasGenericBestPractices(st: SubtopicContent): boolean {
  return st.bestPractices['on-prem']?.[0]?.toLowerCase().includes('run in your own data center') ?? false;
}
function hasGenericTools(st: SubtopicContent): boolean {
  return st.tools.length === 1 && st.tools[0]?.name.toLowerCase().includes('choose tools that match your deployment');
}
function hasGenericRisks(st: SubtopicContent): boolean {
  return st.risksIfMissing.join('|') === 'Tight coupling|Brittle changes|Hard to scale.';
}
function hasGenericTradeoff(st: SubtopicContent): boolean {
  return st.tradeoffs.win[0] === 'Clear boundaries' && st.tradeoffs.lose[0] === 'Operational overhead';
}
function hasGenericNfr(st: SubtopicContent): boolean {
  return st.nfrImpact.scalability.toLowerCase().includes('horizontal scaling when designed stateless');
}
function hasGenericAnti(st: SubtopicContent): boolean {
  return st.antiPatterns.join('|') === 'God service|Implicit contracts|No versioning.';
}
function hasGenericGuardrails(st: SubtopicContent): boolean {
  return st.guardrails.join('|') === 'Contract tests|Schema registry|Observability.';
}

function enrichSubtopic(topicTitle: string, st: SubtopicContent): SubtopicContent {
  const category = inferCategory(topicTitle, st.title);
  const next: SubtopicContent = { ...st };

  if (hasGenericWhat(st)) next.whatItIs = generatedWhat(topicTitle, st.title, category);
  if (hasGenericWhy(st)) next.whyItExists = generatedWhy(st.title, category);
  if (hasGenericBestPractices(st)) next.bestPractices = generatedBestPractices(st.title, category);
  if (hasGenericTools(st)) next.tools = generatedTools(category);
  if (hasGenericRisks(st)) next.risksIfMissing = generatedRisks(st.title);
  if (hasGenericTradeoff(st)) next.tradeoffs = generatedTradeoff();
  if (hasGenericNfr(st)) next.nfrImpact = generatedNfr(category);
  if (hasGenericAnti(st)) next.antiPatterns = generatedAntiPatterns(st.title);
  if (hasGenericGuardrails(st)) next.guardrails = generatedGuardrails();

  // Blackbox enrichment for default generic blackbox content.
  if (
    st.blackboxView.ingress.toLowerCase().includes('data/requests enter via defined channels') &&
    st.blackboxView.egress.toLowerCase().includes('processed data or responses leave via defined channels')
  ) {
    next.blackboxView = generatedBlackbox(category, st.title);
  }

  return next;
}

/**
 * Topic IDs that have been fully refined with custom A–I content.
 * These topics are returned unchanged—no enrichment runs, so nothing overwrites their headings or subheadings.
 * When you refine another topic (e.g. Data Processing, Security), add its id here.
 */
const REFINED_TOPIC_IDS = new Set<string>(['ingestion', 'integration', 'data-processing', 'storage', 'memory-retrieval', 'compute', 'serving', 'ai-reasoning', 'orchestration', 'governance', 'security', 'observability', 'network']);

export function enrichTopicsContent(rawTopics: MainTopic[]): MainTopic[] {
  return rawTopics.map((topic) => {
    if (REFINED_TOPIC_IDS.has(topic.id)) return topic;
    return {
      ...topic,
      subtopics: topic.subtopics.map((st) => enrichSubtopic(topic.title, st)),
    };
  });
}

