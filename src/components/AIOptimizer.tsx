'use client';

import React, { useState } from 'react';
import { Resume, JobDescription, AIBulletRewrite } from '@/types';
import { generateAIBulletRewrites } from '@/lib/matchEngine';
import confetti from 'canvas-confetti';
import { Zap, Check, Copy, Sparkles, RefreshCw, TrendingUp } from 'lucide-react';

interface AIOptimizerProps {
  resume: Resume;
  jd: JobDescription;
  onResumeUpdate: (updatedResume: Resume) => void;
}

export const AIOptimizer: React.FC<AIOptimizerProps> = ({
  resume,
  jd,
  onResumeUpdate
}) => {
  const [rewrites, setRewrites] = useState<AIBulletRewrite[]>(() => generateAIBulletRewrites(resume, jd));
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleRegenerate = () => {
    setRewrites(generateAIBulletRewrites(resume, jd));
  };

  const handleApplyRewrite = (rewrite: AIBulletRewrite) => {
    const updatedExp = resume.experience.map(exp => {
      const bulletIdx = exp.bullets.findIndex(b => b === rewrite.original);
      if (bulletIdx !== -1) {
        const newBullets = [...exp.bullets];
        newBullets[bulletIdx] = rewrite.improved;
        return { ...exp, bullets: newBullets };
      }
      return exp;
    });

    const updatedResume: Resume = {
      ...resume,
      experience: updatedExp
    };

    onResumeUpdate(updatedResume);
    setAppliedIds(prev => [...prev, rewrite.id]);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge badge-cyan">AI RESUME TAILOR</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target: {jd.title}</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              AI Experience Bullet Point Optimizer
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-sub)' }}>
              Transform passive work descriptions into high-impact, quantified achievement bullets tailored to target job keywords.
            </p>
          </div>

          <button onClick={handleRegenerate} className="btn-secondary">
            <RefreshCw size={16} />
            <span>Re-Generate Alternatives</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '16px' }}>
        {rewrites.map((item, idx) => {
          const isApplied = appliedIds.includes(item.id);
          const isCopied = copiedId === item.id;

          return (
            <div
              key={item.id}
              className="glass-card"
              style={{
                padding: '20px',
                border: isApplied ? '1px solid var(--accent-emerald)' : '1px solid var(--border-glass)',
                background: isApplied ? 'rgba(5, 150, 105, 0.05)' : 'var(--bg-card)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-purple">Bullet #{idx + 1}</span>
                  <span className="badge badge-cyan">{item.category} Impact</span>
                  <span className="badge badge-emerald" style={{ fontWeight: 700 }}>
                    <TrendingUp size={12} />
                    {item.metricAdded}
                  </span>
                </div>

                {isApplied && (
                  <span className="badge badge-emerald">
                    <Check size={14} /> Applied to Resume
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                
                <div style={{ background: 'var(--bg-card-hover)', padding: '14px', borderRadius: '10px', border: '1px solid var(--border-glass)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Original Draft:
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-sub)', fontStyle: 'italic' }}>
                    "{item.original}"
                  </p>
                </div>

                <div style={{ background: 'rgba(37, 99, 235, 0.08)', padding: '14px', borderRadius: '10px', border: '1px solid var(--border-glow)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-cyan)', textTransform: 'uppercase', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={12} />
                    <span>AI Quantified & Keyword-Enriched:</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500 }}>
                    "{item.improved}"
                  </p>
                </div>
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px', background: 'var(--bg-card-hover)', padding: '8px 12px', borderRadius: '8px' }}>
                💡 <strong>AI Rationale:</strong> {item.reason}
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => handleCopyText(item.improved, item.id)}
                  className="btn-secondary"
                  style={{ fontSize: '0.82rem' }}
                >
                  {isCopied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                  <span>{isCopied ? 'Copied!' : 'Copy Bullet'}</span>
                </button>

                <button
                  onClick={() => handleApplyRewrite(item)}
                  disabled={isApplied}
                  className="btn-primary"
                  style={{
                    fontSize: '0.82rem',
                    opacity: isApplied ? 0.6 : 1,
                    cursor: isApplied ? 'default' : 'pointer'
                  }}
                >
                  {isApplied ? <Check size={14} /> : <Zap size={14} />}
                  <span>{isApplied ? 'Applied' : 'Apply to Resume'}</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
