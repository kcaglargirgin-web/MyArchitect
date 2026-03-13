'use client';

import Link from 'next/link';
import type { MainTopic } from '@/content/types';

interface TopicGridProps {
  topics: MainTopic[];
  searchQuery?: string;
}

export function TopicGrid({ topics, searchQuery = '' }: TopicGridProps) {
  const highlight = (text: string) => {
    if (!searchQuery.trim()) return text;
    const q = searchQuery.toLowerCase();
    const i = text.toLowerCase().indexOf(q);
    if (i === -1) return text;
    return (
      <>
        {text.slice(0, i)}
        <mark style={{ background: 'var(--accent-muted)', color: 'var(--text-primary)', padding: '0 0.1em' }}>
          {text.slice(i, i + q.length)}
        </mark>
        {text.slice(i + q.length)}
      </>
    );
  };

  return (
    <div
      role="list"
      aria-label="Architecture topics"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1rem',
      }}
    >
      {topics.map((topic) => (
        <Link
          key={topic.id}
          href={`/topic/${topic.slug}`}
          role="listitem"
          className="topic-card"
          style={{
            display: 'block',
            padding: '1.25rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'inherit',
            textDecoration: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
        >
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.125rem' }}>
            {highlight(topic.title)}
          </h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {highlight(topic.shortDescription)}
          </p>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: '0.5rem', display: 'inline-block' }}>
            {topic.subtopics.length} subtopics →
          </span>
        </Link>
      ))}
    </div>
  );
}
