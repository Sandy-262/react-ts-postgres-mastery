import React from 'react';
import { AlertTriangle, Coffee, Cpu, Sparkles, Compass } from 'lucide-react';
import type { CalloutData } from '../types';
import { RichText } from './RichText';

const CONFIG: Record<CalloutData['kind'], { icon: React.ReactNode; color: string; prefix: string }> = {
  'java-bridge': { icon: <Coffee size={18} />, color: 'var(--accent-java)', prefix: 'Core Java Bridge' },
  tip: { icon: <Sparkles size={18} />, color: 'var(--accent-success)', prefix: 'Pro Teacher Tip' },
  warning: { icon: <AlertTriangle size={18} />, color: 'var(--accent-warning)', prefix: 'Watch Out — Common Trap' },
  'under-hood': { icon: <Cpu size={18} />, color: 'var(--accent-pg)', prefix: 'Under the Hood' },
  analogy: { icon: <Compass size={18} />, color: 'var(--accent-react)', prefix: 'Mental Model Analogy' },
};

export const Callout: React.FC<{ data: CalloutData }> = ({ data }) => {
  const meta = CONFIG[data.kind];
  return (
    <aside className={`callout callout-${data.kind}`}>
      <div className="callout-icon" style={{ color: meta.color }}>
        {meta.icon}
      </div>
      <div>
        <div className="callout-title" style={{ color: meta.color }}>
          {data.title || meta.prefix}
        </div>
        <p className="callout-body"><RichText text={data.body} /></p>
      </div>
    </aside>
  );
};
