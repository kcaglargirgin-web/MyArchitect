'use client';

/**
 * Shown on Ingestion and Integration & Interface Fabric topic pages.
 * When Integration.pdf is present in the repo, replace placeholder content with extracted key points.
 */
export function IntegrationNotice() {
  return (
    <div
      role="note"
      aria-label="Integration document notice"
      style={{
        padding: '0.75rem 1rem',
        marginBottom: '1.5rem',
        background: 'var(--bg-tertiary)',
        border: '1px dashed var(--border)',
        borderRadius: 'var(--radius)',
        fontSize: '0.875rem',
        color: 'var(--text-muted)',
      }}
    >
      <strong>TODO:</strong> Drop Integration.pdf into the repo to enrich Ingestion and Integration &amp; Interface Fabric sections with extracted key points.
    </div>
  );
}
