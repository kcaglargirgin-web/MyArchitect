'use client';

import { useState } from 'react';
import type { TechStackExampleItem } from '@/content/types';

interface TechStackBlockProps {
  items: TechStackExampleItem[];
  className?: string;
}

const deploymentLabels: Record<string, string> = {
  'on-prem': 'On-prem',
  cloud: 'Cloud',
  multicloud: 'Multi-cloud',
  hybrid: 'Hybrid',
};

export function TechStackBlock({ items, className = '' }: TechStackBlockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hasItems = items?.length > 0;

  return (
    <div className={`tech-stack-block ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        aria-expanded={isOpen}
        aria-controls="tech-stack-list"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          width: '100%',
          padding: '0.5rem 0',
          marginBottom: isOpen ? '0.75rem' : 0,
          background: 'none',
          border: 'none',
          borderBottom: '1px solid var(--border)',
          color: 'var(--accent)',
          fontSize: '0.875rem',
          fontWeight: 600,
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span aria-hidden style={{ transition: 'transform 0.2s', transform: isOpen ? 'rotate(90deg)' : 'rotate(0)' }}>
          ▶
        </span>
        {isOpen ? 'Tech stack example (2026) — Click to hide' : 'Tech stack example (2026) — Click to show'}
      </button>
      <div
        id="tech-stack-list"
        role="region"
        aria-label="Tech stack examples"
        hidden={!isOpen}
        style={{
          overflow: 'hidden',
          transition: 'opacity 0.2s',
          opacity: isOpen ? 1 : 0,
          display: isOpen ? 'block' : 'none',
        }}
      >
        {!hasItems ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: '0.5rem 0 0' }}>
            No tech stack examples configured for this subtopic. Add entries in <code style={{ fontSize: '0.8em' }}>content/topics.ts</code>.
          </p>
        ) : (
        <div style={{ overflowX: 'auto' }}>
          <table
            role="table"
            aria-label="Tech stack by deployment model and license"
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
                    fontWeight: 600,
                  }}
                >
                  Name
                </th>
                <th
                  scope="col"
                  style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    borderBottom: '2px solid var(--border)',
                    color: 'var(--text-secondary)',
                    fontWeight: 600,
                  }}
                >
                  Category
                </th>
                <th
                  scope="col"
                  style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    borderBottom: '2px solid var(--border)',
                    color: 'var(--text-secondary)',
                    fontWeight: 600,
                  }}
                >
                  Deployment
                </th>
                <th
                  scope="col"
                  style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    borderBottom: '2px solid var(--border)',
                    color: 'var(--text-secondary)',
                    fontWeight: 600,
                  }}
                >
                  Open source
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((row, i) => (
                <tr key={i}>
                  <td
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderBottom: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {row.name}
                  </td>
                  <td
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderBottom: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {row.category ?? '—'}
                  </td>
                  <td
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderBottom: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {row.deploymentModels.map((d) => deploymentLabels[d] ?? d).join(', ')}
                  </td>
                  <td
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderBottom: '1px solid var(--border)',
                      color: row.isOpenSource ? 'var(--accent)' : '#d46b4a',
                      fontWeight: 500,
                    }}
                  >
                    {row.isOpenSource ? 'Yes' : 'No'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
      </div>
    </div>
  );
}
