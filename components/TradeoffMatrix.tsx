'use client';

import type { Tradeoff } from '@/content/types';

interface TradeoffMatrixProps {
  tradeoffs: Tradeoff;
  className?: string;
  hideHeading?: boolean;
}

export function TradeoffMatrix({ tradeoffs, className = '', hideHeading }: TradeoffMatrixProps) {
  return (
    <div className={className}>
      {!hideHeading && (
        <h4 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Win vs Lose (trade-offs)</h4>
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
        }}
      >
        <div>
          <div style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: '0.5rem' }}>You win</div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {tradeoffs.win.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
        <div>
          <div style={{ color: '#d46b4a', fontWeight: 600, marginBottom: '0.5rem' }}>You lose / accept</div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {tradeoffs.lose.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
