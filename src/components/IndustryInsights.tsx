'use client';

import React from 'react';
import { BriefcaseBusiness, Lightbulb } from 'lucide-react';
import './IndustryInsights.css';

interface IndustryInsightsProps {
  topic: string;
  tip: string;
}

export const IndustryInsights: React.FC<IndustryInsightsProps> = ({ topic, tip }) => {
  return (
    <aside className="industry-insights-card glass animate-message" aria-label="Industry interview insight">
      <div className="industry-insights-header">
        <div className="industry-insights-badge">
          <BriefcaseBusiness size={16} />
          <span>Pro-Tip</span>
        </div>
        <div className="industry-insights-icon">
          <Lightbulb size={16} />
        </div>
      </div>

      <p className="industry-insights-label">How {topic} shows up in interviews</p>
      <p className="industry-insights-copy">{tip}</p>
    </aside>
  );
};
