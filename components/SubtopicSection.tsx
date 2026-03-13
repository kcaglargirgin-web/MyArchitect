'use client';

import type { SubtopicContent } from '@/content/types';
import { NfrTable } from './NfrTable';
import { TradeoffMatrix } from './TradeoffMatrix';
import { ToolingList } from './ToolingList';
import { BlackboxLens } from './BlackboxLens';
import { TechStackBlock } from './TechStackBlock';
import { useState } from 'react';
import type { DeploymentModel } from '@/content/types';

interface SubtopicSectionProps {
  subtopic: SubtopicContent;
  deploymentModel: DeploymentModel;
  showBlackboxLens: boolean;
}

export function SubtopicSection({ subtopic, deploymentModel, showBlackboxLens }: SubtopicSectionProps) {
  const [lensOpen, setLensOpen] = useState(false);
  const practices = subtopic.bestPractices[deploymentModel] ?? subtopic.bestPractices.cloud;

  return (
    <section
      id={`subtopic-${subtopic.id}`}
      aria-labelledby={`subtopic-title-${subtopic.id}`}
      className="subtopic-content"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <h2 id={`subtopic-title-${subtopic.id}`} className="subtopic-page-title">
          {subtopic.title}
        </h2>
        {showBlackboxLens && (
          <button
            type="button"
            onClick={() => setLensOpen((o) => !o)}
            aria-expanded={lensOpen}
            aria-label="Toggle Blackbox lens"
            className="blackbox-lens-btn"
          >
            Blackbox lens
          </button>
        )}
      </div>

      {lensOpen && (
        <BlackboxLens
          blackboxView={subtopic.blackboxView}
          isOpen={lensOpen}
          onClose={() => setLensOpen(false)}
        />
      )}

      <div className="content-section">
        <span className="section-title">A) What it is</span>
        <ul className="section-body">
          {subtopic.whatItIs.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="content-section">
        <span className="section-title">B) Why it exists</span>
        <ul className="section-body">
          {subtopic.whyItExists.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="content-section">
        <span className="section-title">C) Blackbox view</span>
        <dl className="section-body">
          <dt>Ingress</dt>
          <dd>{subtopic.blackboxView.ingress}</dd>
          <dt>Egress</dt>
          <dd>{subtopic.blackboxView.egress}</dd>
          <dt>Contract</dt>
          <dd>{subtopic.blackboxView.contract}</dd>
          {subtopic.blackboxView.state && (
            <>
              <dt>State</dt>
              <dd>{subtopic.blackboxView.state}</dd>
            </>
          )}
          {subtopic.blackboxView.failureModes?.length ? (
            <>
              <dt>Failure modes</dt>
              <dd>{subtopic.blackboxView.failureModes.join('; ')}</dd>
            </>
          ) : null}
        </dl>
      </div>

      <div className="content-section">
        <span className="section-title">D) Best practices by deployment model</span>
        <p className="section-meta">Selected: <strong>{deploymentModel}</strong></p>
        <ul className="section-body">
          {practices.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="content-section">
        <span className="section-title">E) Best current tools</span>
        <div className="section-body">
          <ToolingList tools={subtopic.tools} hideHeading />
        </div>
      </div>

      <div className="content-section">
        <span className="section-title">F) Risks if missing / done poorly</span>
        <ul className="section-body">
          {subtopic.risksIfMissing.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="content-section">
        <span className="section-title">G) Win vs Lose</span>
        <div className="section-body">
          <TradeoffMatrix tradeoffs={subtopic.tradeoffs} hideHeading />
        </div>
      </div>

      <div className="content-section">
        <span className="section-title">H) NFR impact</span>
        <div className="section-body">
          <NfrTable data={subtopic.nfrImpact} deploymentModel={deploymentModel} />
        </div>
      </div>

      <div className="content-section">
        <span className="section-title">I) Anti-patterns & guardrails</span>
        <p className="section-subtitle" style={{ marginTop: '0.5rem' }}>Anti-patterns</p>
        <ul className="section-body">
          {subtopic.antiPatterns.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        {subtopic.guardrails.length > 0 && (
          <>
            <p className="section-subtitle" style={{ marginTop: '0.75rem' }}>Guardrails</p>
            <ul className="section-body">
              {subtopic.guardrails.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="content-section">
        <span className="section-title">Tech stack example (2026)</span>
        <p className="section-meta">Current tech stack by deployment model; open source vs proprietary. Click to show or hide.</p>
        <TechStackBlock items={subtopic.techStackExamples ?? []} />
      </div>
    </section>
  );
}
