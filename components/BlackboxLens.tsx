'use client';

import type { BlackboxView } from '@/content/types';

interface BlackboxLensProps {
  blackboxView: BlackboxView;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export function BlackboxLens({ blackboxView, isOpen, onClose, className = '' }: BlackboxLensProps) {
  if (!isOpen) return null;
  return (
    <aside
      role="complementary"
      aria-label="Blackbox lens for current section"
      className={className}
      style={{
        position: 'fixed',
        bottom: '1rem',
        right: '1rem',
        width: 'min(320px, calc(100vw - 2rem))',
        padding: '1rem',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--accent)',
        borderRadius: 'var(--radius)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        zIndex: 50,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <strong style={{ color: 'var(--accent)', fontSize: '0.875rem' }}>Blackbox lens</strong>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Blackbox lens"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '0.25rem',
          }}
        >
          ×
        </button>
      </div>
      <dl style={{ margin: 0, fontSize: '0.8125rem' }}>
        <dt style={{ color: 'var(--accent-muted)', marginTop: '0.5rem' }}>Ingress</dt>
        <dd style={{ margin: '0.15rem 0 0', color: 'var(--text-secondary)' }}>{blackboxView.ingress}</dd>
        <dt style={{ color: 'var(--accent-muted)', marginTop: '0.5rem' }}>Egress</dt>
        <dd style={{ margin: '0.15rem 0 0', color: 'var(--text-secondary)' }}>{blackboxView.egress}</dd>
        <dt style={{ color: 'var(--accent-muted)', marginTop: '0.5rem' }}>Contract</dt>
        <dd style={{ margin: '0.15rem 0 0', color: 'var(--text-secondary)' }}>{blackboxView.contract}</dd>
        {blackboxView.state && (
          <>
            <dt style={{ color: 'var(--accent-muted)', marginTop: '0.5rem' }}>State</dt>
            <dd style={{ margin: '0.15rem 0 0', color: 'var(--text-secondary)' }}>{blackboxView.state}</dd>
          </>
        )}
        {blackboxView.failureModes && blackboxView.failureModes.length > 0 && (
          <>
            <dt style={{ color: 'var(--accent-muted)', marginTop: '0.5rem' }}>Failure modes</dt>
            <dd style={{ margin: '0.15rem 0 0', color: 'var(--text-secondary)' }}>
              {blackboxView.failureModes.join('; ')}
            </dd>
          </>
        )}
      </dl>
    </aside>
  );
}
