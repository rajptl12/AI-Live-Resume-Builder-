'use client';

import React from 'react';
import { MatchAnalysis, Resume, JobDescription } from '@/types';
import { ATSScoreCard } from './ATSScoreCard';
import { CheckCircle2, XCircle, Sparkles, ArrowRight, Lightbulb, ThumbsUp, ThumbsDown, Zap, Plus } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MatchDashboardProps {
  analysis: MatchAnalysis;
  resume: Resume;
  jd: JobDescription;
  onNavigateToOptimizer: () => void;
  onNavigateToCoverLetter: () => void;
  onResumeUpdate?: (updated: Resume) => void;
}

export const MatchDashboard: React.FC<MatchDashboardProps> = ({
  analysis,
  resume,
  jd,
  onNavigateToOptimizer,
  onNavigateToCoverLetter,
  onResumeUpdate
}) => {
  
  const handleImportSkill = (skill: string) => {
    if (!onResumeUpdate) return;
    const updated: Resume = {
      ...resume,
      skills: {
        ...resume.skills,
        technical: Array.from(new Set([...resume.skills.technical, skill]))
      }
    };
    onResumeUpdate(updated);
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
  };

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      
      <div className="glass-card-glow" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <span className="badge badge-cyan pulse-glow">AI MATCH DIAGNOSTIC REPORT</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Live Evaluated</span>
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '10px', letterSpacing: '-0.5px' }}>
            {resume.candidateName} &rarr; <span className="gradient-text">{jd.title}</span>
          </h1>

          <p style={{ fontSize: '0.98rem', color: 'var(--text-sub)', maxWidth: '850px', marginBottom: '24px', lineHeight: 1.6 }}>
            Target Company: <strong style={{ color: 'var(--text-main)' }}>{jd.company}</strong> ({jd.location}).
            Overall match index evaluated at <strong style={{ color: 'var(--accent-cyan)' }}>{analysis.overallScore}%</strong> based on ATS parser rules, required keyword density, and quantitative metric density.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button onClick={onNavigateToOptimizer} className="btn-primary" style={{ fontSize: '0.95rem' }}>
              <Zap size={18} />
              <span>Optimize Resume Bullets (+{Math.round(100 - analysis.overallScore)}% Boost)</span>
            </button>

            <button onClick={onNavigateToCoverLetter} className="btn-secondary" style={{ fontSize: '0.95rem' }}>
              <Sparkles size={18} color="var(--accent-purple)" />
              <span>Generate AI Cover Letter</span>
            </button>
          </div>
        </div>
      </div>

      <ATSScoreCard analysis={analysis} />

      <div className="glass-card" style={{ padding: '28px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={22} color="var(--accent-cyan)" />
          <span>Skill Gap Matrix & 1-Click Skill Importer</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          
          <div style={{ background: 'rgba(5, 150, 105, 0.05)', borderRadius: '14px', padding: '18px', border: '1px solid rgba(5, 150, 105, 0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={18} />
                Matched Skills ({analysis.matchedSkills.length})
              </span>
              <span className="badge badge-emerald">Verified In Resume</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {analysis.matchedSkills.map((skill, idx) => (
                <span key={idx} className="badge badge-emerald" style={{ fontSize: '0.82rem', padding: '6px 12px' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div style={{ background: 'rgba(220, 38, 38, 0.05)', borderRadius: '14px', padding: '18px', border: '1px solid rgba(220, 38, 38, 0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-red)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <XCircle size={18} />
                Missing Critical Skills ({analysis.missingRequiredSkills.length})
              </span>
              <span className="badge badge-red">Click to 1-Click Import</span>
            </div>
            {analysis.missingRequiredSkills.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {analysis.missingRequiredSkills.map((skill, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleImportSkill(skill)}
                    className="badge badge-red"
                    style={{ fontSize: '0.82rem', padding: '6px 12px', cursor: 'pointer', border: 'none' }}
                  >
                    <Plus size={14} /> Import {skill}
                  </button>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-sub)' }}>🎉 100% Required Skills Matched!</p>
            )}
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '28px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '18px' }}>
          Keyword Frequency Distribution (JD vs Resume)
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {analysis.keywordFrequency.map((item, idx) => {
            const hasMatch = item.countInResume > 0;
            return (
              <div
                key={idx}
                style={{
                  background: hasMatch ? 'rgba(37, 99, 235, 0.08)' : 'var(--bg-card-hover)',
                  border: hasMatch ? '1px solid var(--accent-cyan)' : '1px solid var(--border-glass)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.88rem'
                }}
              >
                <span style={{ fontWeight: 600, color: hasMatch ? 'var(--accent-cyan)' : 'var(--text-muted)' }}>
                  {item.keyword}
                </span>
                <span style={{ fontSize: '0.78rem', padding: '2px 8px', borderRadius: '6px', background: 'rgba(0,0,0,0.1)', color: 'var(--text-sub)' }}>
                  JD: {item.countInJD} | You: {item.countInResume}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
        
        <div className="glass-card" style={{ padding: '26px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-emerald)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ThumbsUp size={20} />
            <span>Key Match Strengths</span>
          </h3>
          <ul style={{ listStyle: 'none', display: 'grid', gap: '12px' }}>
            {analysis.strengths.map((str, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: 'var(--text-sub)' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card" style={{ padding: '26px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-amber)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ThumbsDown size={20} />
            <span>Areas for Improvement</span>
          </h3>
          <ul style={{ listStyle: 'none', display: 'grid', gap: '12px' }}>
            {analysis.weaknesses.map((wk, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: 'var(--text-sub)' }}>
                <XCircle size={18} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{wk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '28px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lightbulb size={22} color="var(--accent-amber)" />
          <span>High-Impact AI Optimization Steps</span>
        </h2>

        <div style={{ display: 'grid', gap: '14px' }}>
          {analysis.actionableSuggestions.map(sug => (
            <div
              key={sug.id}
              style={{
                background: 'var(--bg-card-hover)',
                border: '1px solid var(--border-glass)',
                borderRadius: '14px',
                padding: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '14px'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span className={`badge ${sug.impact === 'High' ? 'badge-red' : 'badge-amber'}`}>
                    {sug.impact} Impact
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{sug.category}</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{sug.title}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-sub)', marginTop: '2px' }}>{sug.detail}</div>
              </div>

              <button onClick={onNavigateToOptimizer} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
                <span>Fix Now</span>
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
