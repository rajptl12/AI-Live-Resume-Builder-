'use client';

import React, { useState, useRef } from 'react';
import { Resume } from '@/types';
import { SAMPLE_RESUMES } from '@/lib/sampleData';
import { UploadCloud, CheckCircle, FileText, User, Mail, Phone, MapPin, Sparkles, Lightbulb, Zap, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResumeUploaderProps {
  currentResume: Resume;
  onResumeChange: (resume: Resume) => void;
  onNavigateToOptimizer?: () => void;
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({
  currentResume,
  onResumeChange,
  onNavigateToOptimizer
}) => {
  const [isEditingText, setIsEditingText] = useState(false);
  const [rawInput, setRawInput] = useState(currentResume.rawText);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelectPreset = (presetId: string) => {
    const selected = SAMPLE_RESUMES.find(r => r.id === presetId);
    if (selected) {
      onResumeChange(selected);
      setRawInput(selected.rawText);
      setUploadNotice(`Loaded preset: ${selected.candidateName}'s Resume`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        parseAndSetCustomText(content, file.name);
      }
    };
    reader.readAsText(file);
  };

  const parseAndSetCustomText = (text: string, sourceName: string) => {
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    const nameLine = lines[0] || 'Uploaded Candidate';
    
    const detectedSkills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'SQL', 'GraphQL', 'System Design', 'Agile', 'Scrum']
      .filter(kw => text.toLowerCase().includes(kw.toLowerCase()));

    const updated: Resume = {
      ...currentResume,
      id: `uploaded-${Date.now()}`,
      title: `Uploaded Resume (${sourceName})`,
      candidateName: nameLine.split('|')[0]?.trim() || 'Uploaded Candidate',
      rawText: text,
      summary: text.slice(0, 320) + '...',
      skills: {
        ...currentResume.skills,
        technical: detectedSkills.length > 0 ? detectedSkills : currentResume.skills.technical
      }
    };
    
    onResumeChange(updated);
    setUploadNotice(`Successfully parsed "${sourceName}"! AI analysis & suggestions updated below.`);
    setIsEditingText(false);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
  };

  const handleRawTextSubmit = () => {
    parseAndSetCustomText(rawInput, 'Custom Text Input');
  };

  const bulletCount = currentResume.experience.reduce((acc, exp) => acc + exp.bullets.length, 0);
  const metricsCount = currentResume.experience.reduce((acc, exp) => {
    return acc + exp.bullets.filter(b => /(\d+%|\$\d+|\d+\+|\d+x|reduced|increased|boosted)/i.test(b)).length;
  }, 0);

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={20} color="var(--accent-cyan)" />
            <span>Candidate Resume Upload & Setup</span>
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Upload your PDF/TXT resume or select candidate profile presets
          </p>
        </div>

        <span className="badge badge-cyan">Active: {currentResume.candidateName}</span>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--text-sub)', marginBottom: '8px', display: 'block', fontWeight: 600 }}>
          ⚡ Quick Select Candidate Presets:
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
          {SAMPLE_RESUMES.map(preset => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset.id)}
              style={{
                background: currentResume.id === preset.id ? 'rgba(37, 99, 235, 0.12)' : 'var(--bg-card)',
                border: currentResume.id === preset.id ? '1px solid var(--accent-cyan)' : '1px solid var(--border-glass)',
                borderRadius: '12px',
                padding: '12px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: 'var(--text-main)'
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: currentResume.id === preset.id ? 'var(--accent-cyan)' : 'var(--text-main)' }}>
                {preset.candidateName}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {preset.title.replace(' Resume', '')}
              </div>
            </button>
          ))}
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".txt,.pdf,.doc,.docx"
        style={{ display: 'none' }}
      />

      <div
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: '2px dashed var(--border-glass)',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center',
          background: 'var(--bg-card-hover)',
          cursor: 'pointer',
          marginBottom: '20px',
          transition: 'all 0.2s ease'
        }}
      >
        <UploadCloud size={32} color="var(--accent-cyan)" style={{ marginBottom: '8px' }} />
        <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
          Click to Upload Resume File (.pdf, .docx, .txt)
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Instant AI parsing, ATS health check, and keyword extraction
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <button
          onClick={() => setIsEditingText(!isEditingText)}
          className="btn-secondary"
          style={{ fontSize: '0.82rem' }}
        >
          <span>{isEditingText ? 'Hide Text Editor' : 'Or Paste Raw Resume Text'}</span>
        </button>
      </div>

      {isEditingText && (
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-sub)', display: 'block', marginBottom: '6px' }}>
            Paste Plain Resume Text:
          </label>
          <textarea
            rows={8}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="Paste full resume text here..."
          />
          <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={handleRawTextSubmit} className="btn-primary" style={{ fontSize: '0.85rem' }}>
              <CheckCircle size={16} />
              <span>Analyze & Apply Resume</span>
            </button>
          </div>
        </div>
      )}

      {uploadNotice && (
        <div style={{ background: 'rgba(5, 150, 105, 0.1)', border: '1px solid var(--accent-emerald)', padding: '12px 16px', borderRadius: '10px', fontSize: '0.85rem', color: 'var(--accent-emerald)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={16} />
          <span>{uploadNotice}</span>
        </div>
      )}

      <div style={{ background: 'var(--bg-card-hover)', borderRadius: '14px', padding: '20px', border: '1px solid var(--border-glow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lightbulb size={18} color="var(--accent-amber)" />
            <span>AI Feedback & Suggestions for {currentResume.candidateName}</span>
          </h3>
          <span className="badge badge-amber">AI AUDIT PASSED</span>
        </div>

        <div style={{ display: 'grid', gap: '10px', marginBottom: '16px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-sub)', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
            <CheckCircle size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              <strong>Extracted Skills:</strong> {currentResume.skills.technical.slice(0, 5).join(', ')} ({currentResume.skills.technical.length} total detected).
            </span>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-sub)', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
            <Zap size={16} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              <strong>Quantified Impact:</strong> {metricsCount} out of {bulletCount} bullet points contain performance metrics or numeric achievements.
            </span>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-sub)', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
            <Lightbulb size={16} color="var(--accent-purple)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              <strong>Next Recommended Action:</strong> Use the AI Bullet Optimizer to boost metric density and match core job requirements.
            </span>
          </div>
        </div>

        {onNavigateToOptimizer && (
          <button onClick={onNavigateToOptimizer} className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>
            <Sparkles size={16} />
            <span>View Tailored AI Improvements & Suggestions</span>
            <ArrowRight size={16} />
          </button>
        )}
      </div>

    </div>
  );
};
