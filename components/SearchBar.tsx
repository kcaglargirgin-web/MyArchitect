'use client';

import { useCallback } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search topics and subtopics…',
  id = 'topic-search',
  className = '',
}: SearchBarProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value),
    [onChange]
  );

  return (
    <label htmlFor={id} className={className} style={{ display: 'block' }}>
      <span className="sr-only">Search architecture topics</span>
      <input
        id={id}
        type="search"
        role="searchbox"
        aria-label="Search architecture topics"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        style={{
          width: '100%',
          padding: '0.5rem 0.75rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          color: 'var(--text-primary)',
          fontSize: '1rem',
        }}
      />
    </label>
  );
}
