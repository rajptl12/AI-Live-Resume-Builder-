'use client';

import React, { useState } from 'react';
import { Resume, JobDescription, CoverLetterTone } from '@/types';
import { generateCoverLetter } from '@/lib/matchEngine';
import { FileText, Copy, Download, Sparkles, Check, RefreshCw } from 'lucide-react';

interface CoverLetterGenProps {
  resume: Resume;
  jd: JobDescription;
}

export const CoverLetterGen: React.FC<CoverLetterGenProps> = ({
  resume,
  jd
}) => {
  const [tone, setTone] = useState<CoverLetterTone>('professional');
  const [letterContent, setLetterContent] = useState<string>(() => generateCoverLetter(resume, jd, tone));
  const [copied, setCopied] = useState(false);

  const handleToneChange = (newTone: CoverLetterTone) => {
    setTone(newTone);
    setLetterContent(generateCoverLetter(resume, jd, newTone));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(letterContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([letterContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${resume.candidateName.replace(/\s+/g, '_')}_Cover_Letter.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge badge-purple">AI COVER LETTER GENERATOR</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Position: {jd.title} at {jd.company}</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              Tailored Executive Cover Letter
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-sub)' }}>
              Automatically synthesizes candidate work history, key tech skills, and target job description requirements.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handleCopy} className="btn-secondary">
              {copied ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Letter'}</span>
            </button>

            <button onClick={handleDownload} className="btn-primary">
              <Download size={16} />
              <span>Download Text File</span>
            </button>
          </div>
        </div>

        <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px', borderTop: '1px solid var(--border-glass)', paddingTop: '16px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-sub)', display: 'flex', alignItems: 'center', fontWeight: 600, marginRight: '8px' }}>
            Select Tone:
          </span>

          {(['professional', 'enthusiastic', 'executive', 'creative'] as CoverLetterTone[]).map(t => (
            <button
              key={t}
              onClick={() => handleToneChange(t)}
              style={{
                background: tone === t ? 'rgba(124, 58, 237, 0.15)' : 'var(--bg-card-hover)',
                border: tone === t ? '1px solid var(--accent-purple)' : '1px solid var(--border-glass)',
                borderRadius: '8px',
                padding: '6px 14px',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: tone === t ? 'var(--accent-purple)' : 'var(--text-sub)',
                cursor: 'pointer',
                textTransform: 'capitalize',
                transition: 'all 0.2s ease'
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card" style={{ padding: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FileText size={16} color="var(--accent-cyan)" />
            <span>Generated Document Draft ({letterContent.split(' ').length} words)</span>
          </div>

          <button onClick={() => setLetterContent(generateCoverLetter(resume, jd, tone))} className="btn-secondary" style={{ fontSize: '0.78rem', padding: '6px 12px' }}>
            <RefreshCw size={14} />
            <span>Regenerate Draft</span>
          </button>
        </div>

        <textarea
          rows={16}
          value={letterContent}
          onChange={(e) => setLetterContent(e.target.value)}
          style={{
            lineHeight: 1.7,
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.95rem',
            background: 'var(--bg-card-hover)',
            border: '1px solid var(--border-glass)',
            padding: '20px',
            borderRadius: '12px',
            color: 'var(--text-main)'
          }}
        />
      </div>

    </div>
  );
};
