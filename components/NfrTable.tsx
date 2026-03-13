'use client';

import type { NfrImpact } from '@/content/types';

interface NfrTableProps {
  data: NfrImpact;
  deploymentModel?: string;
  className?: string;
}

const headers = ['Scalability', 'Reliability', 'Availability', 'Latency', 'Cost'] as const;
const keys: (keyof NfrImpact)[] = ['scalability', 'reliability', 'availability', 'latency', 'cost'];

export function NfrTable({ data, deploymentModel, className = '' }: NfrTableProps) {
  return (
    <div className={className}>
      {deploymentModel && (
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
          NFR impact for: <strong>{deploymentModel}</strong>
        </p>
      )}
      <div style={{ overflowX: 'auto' }}>
        <table
          role="table"
          aria-label="Non-functional requirements impact"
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
              <th
                scope="col"
                style={{
                  textAlign: 'left',
                  padding: '0.5rem 0.75rem',
                  borderBottom: '2px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                Impact
              </th>
            </tr>
          </thead>
          <tbody>
            {keys.map((k) => (
              <tr key={k}>
                <td
                  style={{
                    padding: '0.5rem 0.75rem',
                    borderBottom: '1px solid var(--border)',
                    fontWeight: 500,
                  }}
                >
                  {headers[keys.indexOf(k)]}
                </td>
                <td
                  style={{
                    padding: '0.5rem 0.75rem',
                    borderBottom: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {data[k]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
