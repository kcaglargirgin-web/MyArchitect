'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getTopicBySlug } from '@/content/topics';
import { SubtopicNav } from '@/components/SubtopicNav';
import { SubtopicSection } from '@/components/SubtopicSection';
import type { DeploymentModel } from '@/content/types';

export default function TopicPage() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const topic = slug ? getTopicBySlug(slug) : undefined;

  const [deploymentModel, setDeploymentModel] = useState<DeploymentModel>('cloud');
  const [activeSubtopicId, setActiveSubtopicId] = useState<string | null>(null);
  const [showBlackboxLens, setShowBlackboxLens] = useState(true);

  // Initialize from hash (e.g. #rest) or default to first subtopic (client-only)
  useEffect(() => {
    if (!topic?.subtopics?.length) return;
    const hash = (typeof window !== 'undefined' ? window.location.hash : '').replace(/^#/, '');
    const fromHash = topic.subtopics.find((s) => s.id === hash);
    setActiveSubtopicId(fromHash ? fromHash.id : topic.subtopics[0].id);
  }, [topic?.id, topic?.subtopics]);

  // Update URL hash when selection changes (for shareable links)
  useEffect(() => {
    if (activeSubtopicId && typeof window !== 'undefined') {
      const url = `${window.location.pathname}#${activeSubtopicId}`;
      if (window.location.hash !== `#${activeSubtopicId}`) {
        window.history.replaceState(null, '', url);
      }
    }
  }, [activeSubtopicId]);

  if (!topic) {
    return (
      <article style={{ maxWidth: '64rem', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <p>Topic not found.</p>
        <Link href="/map">Back to Architecture Map</Link>
      </article>
    );
  }

  return (
    <article style={{ maxWidth: '64rem', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <nav aria-label="Breadcrumb" style={{ marginBottom: '1rem', fontSize: '0.875rem' }}>
        <Link href="/">Foundation</Link>
        <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>/</span>
        <Link href="/map">Map</Link>
        <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>/</span>
        <span style={{ color: 'var(--text-secondary)' }}>{topic.title}</span>
      </nav>

      <h1 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>{topic.title}</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{topic.shortDescription}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Deployment model:</span>
          <select
            value={deploymentModel}
            onChange={(e) => setDeploymentModel(e.target.value as DeploymentModel)}
            aria-label="Select deployment model"
            style={{
              padding: '0.35rem 0.5rem',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="on-prem">On-prem</option>
            <option value="cloud">Cloud</option>
            <option value="multicloud">Multi-cloud</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
          <input
            type="checkbox"
            checked={showBlackboxLens}
            onChange={(e) => setShowBlackboxLens(e.target.checked)}
            aria-label="Show Blackbox lens toggle on sections"
          />
          <span style={{ color: 'var(--text-secondary)' }}>Blackbox lens on sections</span>
        </label>
      </div>

      <div className="topic-layout" style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '2rem' }}>
        <aside style={{ minWidth: 0 }}>
          <SubtopicNav
            subtopics={topic.subtopics}
            activeId={activeSubtopicId}
            onSelect={setActiveSubtopicId}
          />
        </aside>
        <div>
          {(() => {
            const id = activeSubtopicId ?? topic.subtopics[0]?.id;
            const st = id ? topic.subtopics.find((s) => s.id === id) : null;
            return st ? (
              <SubtopicSection
                key={st.id}
                subtopic={st}
                deploymentModel={deploymentModel}
                showBlackboxLens={showBlackboxLens}
              />
            ) : null;
          })()}
        </div>
      </div>
    </article>
  );
}
