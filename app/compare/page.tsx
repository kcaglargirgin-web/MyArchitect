'use client';

import type { DeploymentModel } from '@/content/types';

const nfrLabels = ['Scalability', 'Reliability', 'Availability', 'Latency', 'Cost'] as const;
const models: DeploymentModel[] = ['on-prem', 'cloud', 'multicloud', 'hybrid'];

const compareData: Record<DeploymentModel, Record<string, string>> = {
  'on-prem': {
    scalability: 'Manual scaling; capacity planning required.',
    reliability: 'You own redundancy and failover.',
    availability: 'SLA depends on your DC and ops.',
    latency: 'Full control; data locality.',
    cost: 'CapEx-heavy; fixed capacity.',
  },
  cloud: {
    scalability: 'Elastic; auto-scale with demand.',
    reliability: 'Provider SLAs; regional redundancy.',
    availability: 'Managed services SLAs.',
    latency: 'Generally good; watch cross-region.',
    cost: 'OpEx; pay-per-use; watch egress/API costs.',
  },
  multicloud: {
    scalability: 'Elastic per provider; orchestration complexity.',
    reliability: 'Vendor diversity; failover across clouds.',
    availability: 'Multi-provider SLAs.',
    latency: 'Cross-cloud adds latency and cost.',
    cost: 'Higher complexity; potential vendor leverage.',
  },
  hybrid: {
    scalability: 'Mix of manual (on-prem) and elastic (cloud).',
    reliability: 'Unified failover and DR strategy needed.',
    availability: 'Consistent SLAs across envs require discipline.',
    latency: 'Data gravity and placement matter.',
    cost: 'Balance CapEx/OpEx; consistent governance cost.',
  },
};

const nfrKeys = ['scalability', 'reliability', 'availability', 'latency', 'cost'] as const;

export default function ComparePage() {
  return (
    <article style={{ maxWidth: '64rem', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>Compare deployment models</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Aggregated NFR view: scalability, reliability, availability, latency, cost across on-prem, cloud, multi-cloud, and hybrid.
      </p>

      <div style={{ overflowX: 'auto' }}>
        <table
          role="table"
          aria-label="NFR comparison by deployment model"
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '0.875rem',
          }}
        >
          <thead>
            <tr>
              <th
                scope="col"
                style={{
                  textAlign: 'left',
                  padding: '0.5rem 0.75rem',
                  borderBottom: '2px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                NFR
              </th>
              {models.map((m) => (
                <th
                  key={m}
                  scope="col"
                  style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    borderBottom: '2px solid var(--border)',
                    color: 'var(--accent)',
                    minWidth: '10rem',
                  }}
                >
                  {m === 'on-prem' ? 'On-prem' : m === 'multicloud' ? 'Multi-cloud' : m.charAt(0).toUpperCase() + m.slice(1)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {nfrKeys.map((nfr) => (
              <tr key={nfr}>
                <td
                  style={{
                    padding: '0.5rem 0.75rem',
                    borderBottom: '1px solid var(--border)',
                    fontWeight: 500,
                    verticalAlign: 'top',
                  }}
                >
                  {nfrLabels[nfrKeys.indexOf(nfr)]}
                </td>
                {models.map((m) => (
                  <td
                    key={m}
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderBottom: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                      verticalAlign: 'top',
                    }}
                  >
                    {compareData[m][nfr]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
