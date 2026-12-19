import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import type { ComparisonSnippet } from '../types';
import { CodeBlock } from './CodeBlock';
import { RichText } from './RichText';

interface CodeComparisonProps {
  data: ComparisonSnippet;
}

export const CodeComparison: React.FC<CodeComparisonProps> = ({ data }) => {
  const [mode, setMode] = useState<'split' | 'left' | 'right'>('split');

  return (
    <div className="comparison-card">
      <div className="comparison-top">
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{data.title}</div>
          {data.subtitle && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{data.subtitle}</div>
          )}
        </div>
        <div className="view-toggle" role="tablist" aria-label="Code comparison view">
          <button type="button" className={mode === 'split' ? 'active' : ''} onClick={() => setMode('split')}>
            Side by Side
          </button>
          <button type="button" className={mode === 'left' ? 'active' : ''} onClick={() => setMode('left')}>
            {data.left.label}
          </button>
          <button type="button" className={mode === 'right' ? 'active' : ''} onClick={() => setMode('right')}>
            {data.right.label}
          </button>
        </div>
      </div>

      {mode === 'split' ? (
        <div className="comparison-grid">
          <div className="comp-pane">
            <CodeBlock
              code={data.left.code}
              lang={data.left.lang}
              filename={data.left.filename ?? data.left.label}
            />
          </div>
          <div className="comp-pane">
            <CodeBlock
              code={data.right.code}
              lang={data.right.lang}
              filename={data.right.filename ?? data.right.label}
            />
          </div>
        </div>
      ) : mode === 'left' ? (
        <div className="comp-pane">
          <CodeBlock
            code={data.left.code}
            lang={data.left.lang}
            filename={data.left.filename ?? data.left.label}
          />
        </div>
      ) : (
        <div className="comp-pane">
          <CodeBlock
            code={data.right.code}
            lang={data.right.lang}
            filename={data.right.filename ?? data.right.label}
          />
        </div>
      )}

      <div className="comparison-takeaway">
        <Lightbulb size={17} style={{ color: 'var(--accent-java)', flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Aha! Takeaway:</strong> <RichText text={data.takeaway} />
        </div>
      </div>
    </div>
  );
};
