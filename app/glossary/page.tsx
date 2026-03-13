'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { getGlossaryTerms } from '@/content/glossary';

export default function GlossaryPage() {
  const terms = useMemo(() => getGlossaryTerms(), []);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return terms;
    const q = query.toLowerCase();
    return terms.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.topicTitle.toLowerCase().includes(q)
    );
  }, [terms, query]);

  return (
    <article style={{ maxWidth: '52rem', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>Glossary</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        Terms from the architecture encyclopedia. Auto-generated from the content model.
      </p>

      <label htmlFor="glossary-search" style={{ display: 'block', marginBottom: '1rem' }}>
        <span className="sr-only">Filter glossary</span>
        <input
          id="glossary-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by term or definition…"
          aria-label="Filter glossary terms"
          style={{
            width: '100%',
            padding: '0.5rem 0.75rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-primary)',
          }}
        />
      </label>

      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {filtered.map((t) => (
          <li
            key={`${t.topicSlug}-${t.term}`}
            style={{
              padding: '0.75rem 0',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <strong style={{ color: 'var(--text-primary)' }}>{t.term}</strong>
            <p style={{ margin: '0.25rem 0 0', color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
              {t.definition}
            </p>
            <Link
              href={t.subtopicId ? `/topic/${t.topicSlug}#subtopic-${t.subtopicId}` : `/topic/${t.topicSlug}`}
              style={{ fontSize: '0.8125rem', marginTop: '0.25rem', display: 'inline-block' }}
            >
              See: {t.topicTitle} →
            </Link>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>No terms match your filter.</p>
      )}
    </article>
  );
}
