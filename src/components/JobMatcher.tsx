'use client';

import React, { useState } from 'react';
import { JobDescription } from '@/types';
import { SAMPLE_JOB_DESCRIPTIONS } from '@/lib/sampleData';
import { Briefcase, Building, MapPin, DollarSign, CheckCircle, Edit3, Target } from 'lucide-react';

interface JobMatcherProps {
  currentJD: JobDescription;
  onJDChange: (jd: JobDescription) => void;
}

export const JobMatcher: React.FC<JobMatcherProps> = ({
  currentJD,
  onJDChange
}) => {
  const [isEditingJD, setIsEditingJD] = useState(false);
  const [jdText, setJdText] = useState(currentJD.rawText);

  const handleSelectPreset = (presetId: string) => {
    const selected = SAMPLE_JOB_DESCRIPTIONS.find(j => j.id === presetId);
    if (selected) {
      onJDChange(selected);
      setJdText(selected.rawText);
    }
  };

  const handleCustomSubmit = () => {
    const lines = jdText.split('\n').filter(l => l.trim().length > 0);
    const titleLine = lines[0] || 'Custom Job Position';
    
    const extractedSkills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'SQL', 'GraphQL', 'System Design']
      .filter(kw => jdText.toLowerCase().includes(kw.toLowerCase()));

    const updated: JobDescription = {
      ...currentJD,
      id: 'custom-jd',
      title: titleLine.length > 50 ? 'Target Position' : titleLine,
      rawText: jdText,
      requiredSkills: extractedSkills.length > 0 ? extractedSkills : ['JavaScript', 'API Integration', 'Problem Solving']
    };

    onJDChange(updated);
    setIsEditingJD(false);
  };

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Target size={20} color="var(--accent-purple)" />
            <span>Target Job Description Setup</span>
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Select target position preset or paste custom job posting
          </p>
        </div>

        <span className="badge badge-purple">{currentJD.company}</span>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--text-sub)', marginBottom: '8px', display: 'block', fontWeight: 600 }}>
          🎯 Quick Select Job Posting Presets:
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
          {SAMPLE_JOB_DESCRIPTIONS.map(preset => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset.id)}
              style={{
                background: currentJD.id === preset.id ? 'rgba(124, 58, 237, 0.12)' : 'var(--bg-card)',
                border: currentJD.id === preset.id ? '1px solid var(--accent-purple)' : '1px solid var(--border-glass)',
                borderRadius: '12px',
                padding: '12px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: 'var(--text-main)'
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: currentJD.id === preset.id ? 'var(--accent-purple)' : 'var(--text-main)' }}>
                {preset.title}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {preset.company}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div
        onClick={() => setIsEditingJD(!isEditingJD)}
        style={{
          border: '1px dashed var(--border-glass)',
          borderRadius: '12px',
          padding: '16px',
          textAlign: 'center',
          background: 'var(--bg-card-hover)',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        <div style={{ fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <Edit3 size={16} color="var(--accent-purple)" />
          <span>{isEditingJD ? 'Hide Job Description Editor' : 'Paste or Customize Job Description Text'}</span>
        </div>
      </div>

      {isEditingJD && (
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-sub)', display: 'block', marginBottom: '6px' }}>
            Paste Job Description Text:
          </label>
          <textarea
            rows={8}
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Paste target job description text..."
          />
          <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={handleCustomSubmit} className="btn-primary" style={{ fontSize: '0.85rem' }}>
              <CheckCircle size={16} />
              <span>Apply Custom JD</span>
            </button>
          </div>
        </div>
      )}

      <div style={{ background: 'var(--bg-card-hover)', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-glass)' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px' }}>{currentJD.title}</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '12px', fontSize: '0.85rem', color: 'var(--text-sub)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Building size={14} color="var(--accent-purple)" />
            <span>{currentJD.company}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={14} color="var(--accent-purple)" />
            <span>{currentJD.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <DollarSign size={14} color="var(--accent-purple)" />
            <span>{currentJD.salaryRange}</span>
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Required Core Skills:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {currentJD.requiredSkills.map((skill, idx) => (
              <span key={idx} className="badge badge-purple" style={{ fontSize: '0.75rem' }}>{skill}</span>
            ))}
          </div>
        </div>

        {currentJD.preferredSkills.length > 0 && (
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Preferred Qualifications:</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {currentJD.preferredSkills.map((skill, idx) => (
                <span key={idx} className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>{skill}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
