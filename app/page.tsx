'use client';

import { useCallback, useRef } from 'react';
import Link from 'next/link';
import { BlackboxDiagram, type BlackboxPort } from '@/components/BlackboxDiagram';

const sectionIds: Record<BlackboxPort, string> = {
  ingress: 'foundation-ingress',
  egress: 'foundation-egress',
  contract: 'foundation-contract',
  policies: 'foundation-policies',
  telemetry: 'foundation-telemetry',
};

export default function FoundationPage() {
  const refs = useRef<Record<string, HTMLElement | null>>({});

  const scrollToSection = useCallback((port: BlackboxPort) => {
    const id = sectionIds[port];
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <article style={{ maxWidth: '52rem', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>
        Foundation: Everything is a Modular Black Box
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1rem' }}>
        A single mental model for architecture—ingress, egress, contract, and NFRs—applies everywhere.
      </p>

      <section aria-labelledby="what-heading" style={{ marginBottom: '2.5rem' }}>
        <h2 id="what-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
          What “modular blackbox” means
        </h2>
        <ul style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          <li>Each capability is a <strong>black box</strong>: defined by its boundaries, not internals.</li>
          <li><strong>Ingress</strong>: inputs (data, requests, events) enter through defined channels.</li>
          <li><strong>Egress</strong>: outputs leave through defined channels (responses, events, side effects).</li>
          <li><strong>Contract</strong>: schema, API spec, or event contract defines the interface.</li>
          <li>Versioning, observability, and security are first-class at the boundary.</li>
        </ul>
      </section>

      <section aria-labelledby="diagram-heading" style={{ marginBottom: '2.5rem' }}>
        <h2 id="diagram-heading" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
          Interactive: Blackbox module
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9375rem' }}>
          Click a part to jump to the relevant section below.
        </p>
        <BlackboxDiagram onPortClick={scrollToSection} />
      </section>

      <section id="foundation-ingress" aria-labelledby="ingress-heading" style={{ marginBottom: '2.5rem', scrollMarginTop: '2rem' }}>
        <h2 id="ingress-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Ingress</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          All inputs enter through explicit ports: APIs, message queues, event streams, file drops. No back doors.
          Enables rate limiting, validation, and audit at the boundary.
        </p>
      </section>

      <section id="foundation-egress" aria-labelledby="egress-heading" style={{ marginBottom: '2.5rem', scrollMarginTop: '2rem' }}>
        <h2 id="egress-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Egress</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Outputs leave via defined channels. Downstream consumers depend on the contract, not implementation.
          Versioning and compatibility are critical.
        </p>
      </section>

      <section id="foundation-contract" aria-labelledby="contract-heading" style={{ marginBottom: '2.5rem', scrollMarginTop: '2rem' }}>
        <h2 id="contract-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Contract</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Schema, API spec, or event schema defines the interface. Contract-first design reduces integration risk
          and enables independent evolution of producers and consumers.
        </p>
      </section>

      <section id="foundation-policies" aria-labelledby="policies-heading" style={{ marginBottom: '2.5rem', scrollMarginTop: '2rem' }}>
        <h2 id="policies-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Policies</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Governance, security, rate limits, and compliance applied at the boundary. Keeps policy enforcement
          consistent and auditable.
        </p>
      </section>

      <section id="foundation-telemetry" aria-labelledby="telemetry-heading" style={{ marginBottom: '2.5rem', scrollMarginTop: '2rem' }}>
        <h2 id="telemetry-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Telemetry</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Metrics, logs, and traces exported at the boundary. Enables observability without coupling to internals.
        </p>
      </section>

      <section aria-labelledby="why-heading" style={{ marginBottom: '2.5rem' }}>
        <h2 id="why-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Why it’s needed</h2>
        <ul style={{ color: 'var(--text-secondary)' }}>
          <li><strong>Scale</strong>: teams and systems grow; clear boundaries reduce coordination cost.</li>
          <li><strong>Change</strong>: independent deployment and versioning with contract compatibility.</li>
          <li><strong>Governance</strong>: policy and security at the boundary, not scattered.</li>
          <li><strong>Team autonomy</strong>: own the black box end-to-end.</li>
          <li><strong>Risk reduction</strong>: failure isolation and predictable interfaces.</li>
        </ul>
      </section>

      <section aria-labelledby="best-practices-heading" style={{ marginBottom: '2.5rem' }}>
        <h2 id="best-practices-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
          Best practices by deployment model
        </h2>
        <ul style={{ color: 'var(--text-secondary)' }}>
          <li><strong>On-prem</strong>: explicit network boundaries, schema registry, and capacity planning.</li>
          <li><strong>Cloud</strong>: use managed APIs and event services; keep contracts provider-agnostic where possible.</li>
          <li><strong>Multi-cloud</strong>: standardize on open protocols and formats; avoid provider-specific ingress/egress.</li>
          <li><strong>Hybrid</strong>: unified control plane; consistent contracts and identity across locations.</li>
        </ul>
      </section>

      <section aria-labelledby="risks-heading" style={{ marginBottom: '2.5rem' }}>
        <h2 id="risks-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
          Risks if you don’t have blackboxes
        </h2>
        <ul style={{ color: 'var(--text-secondary)' }}>
          <li>Tight coupling and big-bang releases.</li>
          <li>Unclear ownership and blame when things break.</li>
          <li>Security and compliance gaps at fuzzy boundaries.</li>
          <li>Hard to scale teams or technology choices.</li>
        </ul>
      </section>

      <section aria-labelledby="tradeoffs-heading" style={{ marginBottom: '2.5rem' }}>
        <h2 id="tradeoffs-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
          If I choose this: what I win / what I lose
        </h2>
        <ul style={{ color: 'var(--text-secondary)' }}>
          <li><strong>Win</strong>: clear boundaries, testability, independent evolution, better governance.</li>
          <li><strong>Lose / accept</strong>: operational overhead (contracts, versioning), extra network hops, need for contract governance and tooling.</li>
        </ul>
      </section>

      <section aria-labelledby="nfr-heading" style={{ marginBottom: '2.5rem' }}>
        <h2 id="nfr-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
          NFR lens by deployment model
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          Scalability, reliability, availability, latency, and cost vary by where you run:
        </p>
        <ul style={{ color: 'var(--text-secondary)' }}>
          <li><strong>On-prem</strong>: CapEx-heavy; control over latency and data locality; scaling is manual.</li>
          <li><strong>Cloud</strong>: OpEx; elastic scale; SLAs from provider; watch egress and API costs.</li>
          <li><strong>Multi-cloud</strong>: flexibility and vendor leverage; higher complexity and potential latency/cost.</li>
          <li><strong>Hybrid</strong>: balance of control and elasticity; consistent NFRs require discipline across environments.</li>
        </ul>
      </section>

      <nav aria-label="Next step" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
        <Link
          href="/map"
          style={{
            display: 'inline-block',
            padding: '0.5rem 1rem',
            background: 'var(--accent)',
            color: 'var(--bg-primary)',
            borderRadius: 'var(--radius)',
            fontWeight: 600,
          }}
        >
          Explore Architecture Map →
        </Link>
      </nav>
    </article>
  );
}
