'use client';

import { useMemo, useState, useCallback } from 'react';
import { topics } from '@/content/topics';
import { TopicGrid } from '@/components/TopicGrid';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import type { DeploymentModel, WorkloadType, NfrPriority } from '@/content/types';
import { searchTopics } from '@/content/topics';

export default function MapPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [deploymentModel, setDeploymentModel] = useState<DeploymentModel | 'all'>('all');
  const [workload, setWorkload] = useState<WorkloadType>('all');
  const [nfrPriority, setNfrPriority] = useState<NfrPriority>('all');

  const filteredTopics = useMemo(() => {
    let list = topics;
    if (searchQuery.trim()) {
      const results = searchTopics(searchQuery);
      const topicIds = new Set(results.map((r) => r.topic.id));
      list = topics.filter((t) => topicIds.has(t.id));
    }
    return list;
  }, [searchQuery]);

  return (
    <article style={{ maxWidth: '64rem', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>Architecture Map</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        Click a topic to open its detail page. Use search and filters to narrow the list.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <FilterBar
          deploymentModel={deploymentModel}
          workload={workload}
          nfrPriority={nfrPriority}
          onDeploymentChange={setDeploymentModel}
          onWorkloadChange={setWorkload}
          onNfrChange={setNfrPriority}
        />
      </div>

      <TopicGrid topics={filteredTopics} searchQuery={searchQuery} />
    </article>
  );
}
