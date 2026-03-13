'use client';

import { useCallback, useState } from 'react';

export type BlackboxPort = 'ingress' | 'egress' | 'contract' | 'policies' | 'telemetry';

interface BlackboxDiagramProps {
  onPortClick?: (port: BlackboxPort) => void;
  className?: string;
}

const portLabels: Record<BlackboxPort, string> = {
  ingress: 'Ingress',
  egress: 'Egress',
  contract: 'Contract',
  policies: 'Policies',
  telemetry: 'Telemetry',
};

export function BlackboxDiagram({ onPortClick, className = '' }: BlackboxDiagramProps) {
  const [hovered, setHovered] = useState<BlackboxPort | null>(null);
  const [tooltip, setTooltip] = useState<string | null>(null);

  const handleMouseEnter = useCallback((port: BlackboxPort) => {
    setHovered(port);
    const tips: Record<BlackboxPort, string> = {
      ingress: 'Inputs: data, requests, events entering the module.',
      egress: 'Outputs: responses, events, data leaving the module.',
      contract: 'Schema, API spec, or event contract defining the interface.',
      policies: 'Governance, security, rate limits applied at the boundary.',
      telemetry: 'Metrics, logs, traces exported for observability.',
    };
    setTooltip(tips[port]);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(null);
    setTooltip(null);
  }, []);

  const handleClick = useCallback(
    (port: BlackboxPort) => {
      onPortClick?.(port);
    },
    [onPortClick]
  );

  return (
    <figure className={className} aria-label="Blackbox module diagram with Ingress, Egress, Contract, Policies, Telemetry">
      <svg
        viewBox="0 0 320 200"
        className="blackbox-svg"
        style={{ maxWidth: '100%', height: 'auto' }}
      >
        {/* Main box */}
        <rect
          x="80"
          y="50"
          width="160"
          height="100"
          rx="4"
          fill="var(--bg-secondary)"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <text x="160" y="102" textAnchor="middle" fill="var(--text-secondary)" fontSize="12">
          Blackbox Module
        </text>

        {/* Ingress (left) */}
        <g
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleMouseEnter('ingress')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick('ingress')}
          onKeyDown={(e) => e.key === 'Enter' && handleClick('ingress')}
          style={{ cursor: 'pointer' }}
        >
          <line x1="20" y1="100" x2="80" y2="100" stroke="var(--accent)" strokeWidth="2" />
          <polygon points="70,95 80,100 70,105" fill="var(--accent)" />
          <text x="50" y="92" textAnchor="middle" fill="var(--accent)" fontSize="11">Ingress</text>
        </g>

        {/* Egress (right) */}
        <g
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleMouseEnter('egress')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick('egress')}
          onKeyDown={(e) => e.key === 'Enter' && handleClick('egress')}
          style={{ cursor: 'pointer' }}
        >
          <line x1="240" y1="100" x2="300" y2="100" stroke="var(--accent)" strokeWidth="2" />
          <polygon points="250,95 240,100 250,105" fill="var(--accent)" />
          <text x="270" y="92" textAnchor="middle" fill="var(--accent)" fontSize="11">Egress</text>
        </g>

        {/* Contract (top) */}
        <g
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleMouseEnter('contract')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick('contract')}
          onKeyDown={(e) => e.key === 'Enter' && handleClick('contract')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="140" y="20" width="40" height="24" rx="2" fill="var(--bg-tertiary)" stroke="var(--accent-muted)" strokeWidth="1.5" />
          <text x="160" y="36" textAnchor="middle" fill="var(--text-primary)" fontSize="9">Contract</text>
          <line x1="160" y1="44" x2="160" y2="50" stroke="var(--accent-muted)" strokeWidth="1" strokeDasharray="2 2" />
        </g>

        {/* Policies (top-right of box) */}
        <g
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleMouseEnter('policies')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick('policies')}
          onKeyDown={(e) => e.key === 'Enter' && handleClick('policies')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="220" cy="65" r="14" fill="var(--bg-tertiary)" stroke="var(--accent-muted)" strokeWidth="1.5" />
          <text x="220" y="69" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Policies</text>
        </g>

        {/* Telemetry (bottom) */}
        <g
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleMouseEnter('telemetry')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick('telemetry')}
          onKeyDown={(e) => e.key === 'Enter' && handleClick('telemetry')}
          style={{ cursor: 'pointer' }}
        >
          <line x1="160" y1="150" x2="160" y2="180" stroke="var(--accent-muted)" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="160" y="195" textAnchor="middle" fill="var(--accent-muted)" fontSize="10">Telemetry</text>
        </g>
      </svg>
      {tooltip && (
        <div
          role="tooltip"
          style={{
            marginTop: '0.5rem',
            padding: '0.5rem 0.75rem',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
          }}
        >
          <strong style={{ color: 'var(--accent)' }}>{hovered && portLabels[hovered]}:</strong> {tooltip}
        </div>
      )}
    </figure>
  );
}
