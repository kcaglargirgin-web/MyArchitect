export function VersionBanner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="version-banner"
      style={{
        padding: '0.25rem 1rem',
        background: 'var(--bg-tertiary)',
        borderBottom: '1px solid var(--border)',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        textAlign: 'center',
      }}
    >
      MyArchitect v1.0 · Last updated: Mar 2025
    </div>
  );
}
