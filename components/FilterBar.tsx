'use client';

import type { DeploymentModel, WorkloadType, NfrPriority } from '@/content/types';

interface FilterBarProps {
  deploymentModel: DeploymentModel | 'all';
  workload: WorkloadType;
  nfrPriority: NfrPriority;
  onDeploymentChange: (v: DeploymentModel | 'all') => void;
  onWorkloadChange: (v: WorkloadType) => void;
  onNfrChange: (v: NfrPriority) => void;
  className?: string;
}

const deploymentOptions: { value: DeploymentModel | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'on-prem', label: 'On-prem' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'multicloud', label: 'Multi-cloud' },
  { value: 'hybrid', label: 'Hybrid' },
];

const workloadOptions: { value: WorkloadType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'batch', label: 'Batch' },
  { value: 'stream', label: 'Stream' },
  { value: 'real-time', label: 'Real-time' },
];

const nfrOptions: { value: NfrPriority; label: string }[] = [
  { value: 'all', label: 'Any NFR' },
  { value: 'latency', label: 'Latency' },
  { value: 'cost', label: 'Cost' },
  { value: 'reliability', label: 'Reliability' },
  { value: 'scalability', label: 'Scalability' },
  { value: 'availability', label: 'Availability' },
];

export function FilterBar({
  deploymentModel,
  workload,
  nfrPriority,
  onDeploymentChange,
  onWorkloadChange,
  onNfrChange,
  className = '',
}: FilterBarProps) {
  return (
    <div
      role="group"
      aria-label="Filter topics"
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        alignItems: 'center',
      }}
    >
      <div>
        <label htmlFor="filter-deployment" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>
          Deployment
        </label>
        <select
          id="filter-deployment"
          value={deploymentModel}
          onChange={(e) => onDeploymentChange(e.target.value as DeploymentModel | 'all')}
          aria-label="Filter by deployment model"
          style={{
            padding: '0.35rem 0.5rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-primary)',
          }}
        >
          {deploymentOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="filter-workload" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>
          Workload
        </label>
        <select
          id="filter-workload"
          value={workload}
          onChange={(e) => onWorkloadChange(e.target.value as WorkloadType)}
          aria-label="Filter by workload type"
          style={{
            padding: '0.35rem 0.5rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-primary)',
          }}
        >
          {workloadOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="filter-nfr" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>
          Priority NFR
        </label>
        <select
          id="filter-nfr"
          value={nfrPriority}
          onChange={(e) => onNfrChange(e.target.value as NfrPriority)}
          aria-label="Filter by NFR priority"
          style={{
            padding: '0.35rem 0.5rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-primary)',
          }}
        >
          {nfrOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
