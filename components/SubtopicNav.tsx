'use client';

import { useCallback } from 'react';
import type { SubtopicContent } from '@/content/types';

interface SubtopicNavProps {
  subtopics: SubtopicContent[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

export function SubtopicNav({ subtopics, activeId, onSelect }: SubtopicNavProps) {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      const el = document.getElementById(`subtopic-${id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onSelect(id);
    },
    [onSelect]
  );

  return (
    <nav
      aria-label="Subtopic navigation"
      style={{
        position: 'sticky',
        top: '1rem',
        padding: '0.5rem 0',
      }}
    >
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {subtopics.map((st) => (
          <li key={st.id} style={{ marginBottom: '0.25rem' }}>
            <a
              href={`#subtopic-${st.id}`}
              onClick={(e) => handleClick(e, st.id)}
              style={{
                display: 'block',
                padding: '0.35rem 0.5rem',
                borderRadius: 'var(--radius)',
                fontSize: '0.875rem',
                color: activeId === st.id ? 'var(--accent)' : 'var(--text-secondary)',
                background: activeId === st.id ? 'rgba(63, 185, 80, 0.1)' : 'transparent',
                textDecoration: 'none',
              }}
            >
              {st.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
