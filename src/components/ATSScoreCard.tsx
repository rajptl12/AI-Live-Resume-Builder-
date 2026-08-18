'use client';

import React from 'react';
import { MatchAnalysis } from '@/types';
import { ShieldCheck, CheckCircle2, AlertTriangle, AlertCircle, Award } from 'lucide-react';

interface ATSScoreCardProps {
  analysis: MatchAnalysis;
}

export const ATSScoreCard: React.FC<ATSScoreCardProps> = ({ analysis }) => {
  const renderScoreGauge = (score: number, label: string, color: string) => {
    const radius = 38;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div style={{ textAlign: 'center', background: 'var(--bg-card-hover)', padding: '16px', borderRadius: '14px', border: '1px solid var(--border-glass)' }}>
        <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 8px' }}>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle
              cx="45"
              cy="45"
              r={radius}
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="7"
              fill="transparent"
            />
            <circle
              cx="45"
              cy="45"
              r={radius}
              stroke={color}
              strokeWidth="7"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              style={{ transition: 'stroke-dashoffset 1s ease-in-out', transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
            />
          </svg>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '1.2rem', fontWeight: 800 }}>
            {score}%
          </div>
        </div>
        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-sub)' }}>{label}</div>
      </div>
    );
  };

  return (
    <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={22} color="var(--accent-cyan)" />
            <span>ATS Readability & Match Diagnostics</span>
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Real-time parsing verification, keyword coverage, and section alignment metrics
          </p>
        </div>

        <span className="badge badge-emerald" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
          <ShieldCheck size={16} />
          <span>ATS Check: {analysis.atsScore >= 80 ? 'PASSED' : 'OPTIMIZATION NEEDED'}</span>
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {renderScoreGauge(analysis.overallScore, 'Overall Match', 'var(--accent-cyan)')}
        {renderScoreGauge(analysis.atsScore, 'ATS Readability', 'var(--accent-emerald)')}
        {renderScoreGauge(analysis.keywordScore, 'Keyword Coverage', 'var(--accent-purple)')}
        {renderScoreGauge(analysis.experienceScore, 'Experience Align', 'var(--accent-amber)')}
      </div>

      <div>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)' }}>
          ATS Formatting & Parsing Audit Log:
        </h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          {analysis.atsFormattingIssues.map(issue => (
            <div
              key={issue.id}
              style={{
                background: issue.type === 'success' ? 'rgba(5, 150, 105, 0.06)' : issue.type === 'warning' ? 'rgba(217, 119, 6, 0.06)' : 'rgba(220, 38, 38, 0.06)',
                border: issue.type === 'success' ? '1px solid rgba(5, 150, 105, 0.25)' : issue.type === 'warning' ? '1px solid rgba(217, 119, 6, 0.25)' : '1px solid rgba(220, 38, 38, 0.25)',
                borderRadius: '12px',
                padding: '14px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}
            >
              {issue.type === 'success' && <CheckCircle2 size={20} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />}
              {issue.type === 'warning' && <AlertTriangle size={20} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: '2px' }} />}
              {issue.type === 'error' && <AlertCircle size={20} color="var(--accent-red)" style={{ flexShrink: 0, marginTop: '2px' }} />}

              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: issue.type === 'success' ? 'var(--accent-emerald)' : issue.type === 'warning' ? 'var(--accent-amber)' : 'var(--accent-red)' }}>
                  {issue.message}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-sub)', marginTop: '2px' }}>
                  {issue.tip}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
