'use client';

import Link from 'next/link';
import { Logo } from './Logo';

export function Header() {
  return (
    <header
      role="banner"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1.5rem',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <Link
        href="/"
        aria-label="MyArchitect home"
        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
      >
        <Logo size={36} />
        <span style={{ fontWeight: 600, fontSize: '1.125rem', color: 'var(--text-primary)' }}>
          MyArchitect
        </span>
      </Link>
      <nav aria-label="Main" style={{ marginLeft: 'auto', display: 'flex', gap: '1.5rem' }}>
        <Link href="/" className="nav-link">
          Foundation
        </Link>
        <Link href="/map" className="nav-link">
          Architecture Map
        </Link>
        <Link href="/glossary" className="nav-link">
          Glossary
        </Link>
        <Link href="/compare" className="nav-link">
          Compare Models
        </Link>
      </nav>
    </header>
  );
}
