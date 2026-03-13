'use client';

import type { ToolItem } from '@/content/types';

interface ToolingListProps {
  tools: ToolItem[];
  className?: string;
  hideHeading?: boolean;
}

export function ToolingList({ tools, className = '', hideHeading }: ToolingListProps) {
  if (!tools.length) return null;
  return (
    <div className={className}>
      {!hideHeading && (
        <h4 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Best current tools</h4>
      )}
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {tools.map((t, i) => (
          <li
            key={i}
            style={{
              padding: '0.5rem 0',
              borderBottom: i < tools.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <strong style={{ color: 'var(--accent)' }}>{t.name}</strong>
            {t.category && (
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
                ({t.category})
              </span>
            )}
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {t.why}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
