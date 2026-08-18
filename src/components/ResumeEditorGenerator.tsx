'use client';

import React, { useState } from 'react';
import { Resume, JobDescription, ExperienceItem } from '@/types';
import { Sparkles, Plus, Trash2, Edit3, Printer, Check, Eye, FileText, User } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResumeEditorGeneratorProps {
  resume: Resume;
  jd: JobDescription;
  onResumeUpdate: (updated: Resume) => void;
}

export const ResumeEditorGenerator: React.FC<ResumeEditorGeneratorProps> = ({
  resume,
  jd,
  onResumeUpdate
}) => {
  const [editableResume, setEditableResume] = useState<Resume>({ ...resume });
  const [template, setTemplate] = useState<'minimal' | 'glass' | 'corporate'>('minimal');
  const [activeSubTab, setActiveSubTab] = useState<'editor' | 'preview'>('editor');

  const handleFieldChange = (field: keyof Resume, value: any) => {
    const updated = { ...editableResume, [field]: value };
    setEditableResume(updated);
    onResumeUpdate(updated);
  };

  const handleAIImproveSummary = () => {
    const improved = `Results-oriented ${editableResume.title || 'Professional'} with hands-on expertise in ${editableResume.skills.technical.slice(0, 4).join(', ')}. Demonstrated track record of accelerating project delivery by 40% and driving technological innovation tailored for high-growth positions like ${jd.title}.`;
    handleFieldChange('summary', improved);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
  };

  const [newSkill, setNewSkill] = useState('');
  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    const updatedSkills = {
      ...editableResume.skills,
      technical: [...editableResume.skills.technical, newSkill.trim()]
    };
    handleFieldChange('skills', updatedSkills);
    setNewSkill('');
  };

  const handleRemoveSkill = (index: number) => {
    const updatedSkills = {
      ...editableResume.skills,
      technical: editableResume.skills.technical.filter((_, idx) => idx !== index)
    };
    handleFieldChange('skills', updatedSkills);
  };

  const handleUpdateExperience = (expId: string, field: keyof ExperienceItem, value: any) => {
    const updatedExp = editableResume.experience.map(exp => {
      if (exp.id === expId) {
        return { ...exp, [field]: value };
      }
      return exp;
    });
    handleFieldChange('experience', updatedExp);
  };

  const handleUpdateBullet = (expId: string, bulletIdx: number, value: string) => {
    const updatedExp = editableResume.experience.map(exp => {
      if (exp.id === expId) {
        const newBullets = [...exp.bullets];
        newBullets[bulletIdx] = value;
        return { ...exp, bullets: newBullets };
      }
      return exp;
    });
    handleFieldChange('experience', updatedExp);
  };

  const handleAddBullet = (expId: string) => {
    const updatedExp = editableResume.experience.map(exp => {
      if (exp.id === expId) {
        return { ...exp, bullets: [...exp.bullets, 'Spearheaded new initiative resulting in a 25% increase in operational performance.'] };
      }
      return exp;
    });
    handleFieldChange('experience', updatedExp);
  };

  const handleRemoveBullet = (expId: string, bulletIdx: number) => {
    const updatedExp = editableResume.experience.map(exp => {
      if (exp.id === expId) {
        return { ...exp, bullets: exp.bullets.filter((_, idx) => idx !== bulletIdx) };
      }
      return exp;
    });
    handleFieldChange('experience', updatedExp);
  };

  const handleAddExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: 'Senior Developer / Specialist',
      company: 'Tech Innovations Inc.',
      duration: '2023 - Present',
      location: 'Remote / San Francisco, CA',
      bullets: [
        'Led team of software engineers to build scalable cloud microservices.',
        'Optimized system workflow reducing load times by 35%.'
      ]
    };
    handleFieldChange('experience', [newExp, ...editableResume.experience]);
  };

  const handleRemoveExperience = (expId: string) => {
    handleFieldChange('experience', editableResume.experience.filter(e => e.id !== expId));
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const isMinimal = template === 'minimal';
  const isCorporate = template === 'corporate';

  const previewStyles = {
    bg: isMinimal ? '#ffffff' : isCorporate ? '#0f172a' : '#090d16',
    textMain: isMinimal ? '#0f172a' : '#f8fafc',
    textBody: isMinimal ? '#334155' : '#cbd5e1',
    textMuted: isMinimal ? '#64748b' : '#94a3b8',
    accent1: isMinimal ? '#2563eb' : isCorporate ? '#38bdf8' : '#00f2fe',
    accent2: isMinimal ? '#7c3aed' : isCorporate ? '#818cf8' : '#9d4edd',
    border: isMinimal ? '#e2e8f0' : 'rgba(255, 255, 255, 0.1)',
    badgeBg: isMinimal ? '#f1f5f9' : 'rgba(0, 242, 254, 0.1)',
    badgeText: isMinimal ? '#1e293b' : isCorporate ? '#38bdf8' : '#00f2fe'
  };

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge badge-cyan">AI RESUME GENERATOR & EDITOR</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Real-Time Reactivity & Export</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              Generate & Customize Your New Resume
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-sub)' }}>
              Edit details on the left, watch the live preview update instantly on the right, and export to PDF.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div style={{ background: 'var(--bg-card-hover)', padding: '4px', borderRadius: '10px', display: 'flex', gap: '4px', border: '1px solid var(--border-glass)' }}>
              <button
                onClick={() => setActiveSubTab('editor')}
                className={`tab-btn ${activeSubTab === 'editor' ? 'active' : ''}`}
                style={{ fontSize: '0.8rem', padding: '6px 12px' }}
              >
                <Edit3 size={14} /> Editor
              </button>
              <button
                onClick={() => setActiveSubTab('preview')}
                className={`tab-btn ${activeSubTab === 'preview' ? 'active' : ''}`}
                style={{ fontSize: '0.8rem', padding: '6px 12px' }}
              >
                <Eye size={14} /> Full Preview
              </button>
            </div>

            <select
              value={template}
              onChange={(e: any) => setTemplate(e.target.value)}
              style={{ width: 'auto', padding: '8px 12px', fontSize: '0.85rem' }}
            >
              <option value="minimal">📄 Executive Paper (High Contrast White)</option>
              <option value="glass">✨ Modern Cyber Dark</option>
              <option value="corporate">💼 Corporate Tech Navy</option>
            </select>

            <button onClick={handlePrintPDF} className="btn-primary" style={{ fontSize: '0.85rem' }}>
              <Printer size={16} />
              <span>Print / Download PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: activeSubTab === 'preview' ? '1fr' : 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px' }}>
        
        {(activeSubTab === 'editor') && (
          <div style={{ display: 'grid', gap: '20px' }}>
            
            <div className="glass-card" style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={18} color="var(--accent-cyan)" />
                <span>Personal & Contact Info</span>
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Full Name:</label>
                  <input
                    type="text"
                    value={editableResume.candidateName}
                    onChange={(e) => handleFieldChange('candidateName', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Target Headline:</label>
                  <input
                    type="text"
                    value={editableResume.title}
                    onChange={(e) => handleFieldChange('title', e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Email:</label>
                  <input
                    type="text"
                    value={editableResume.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Phone:</label>
                  <input
                    type="text"
                    value={editableResume.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Location:</label>
                  <input
                    type="text"
                    value={editableResume.location}
                    onChange={(e) => handleFieldChange('location', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={18} color="var(--accent-purple)" />
                  <span>Executive Summary</span>
                </h3>

                <button onClick={handleAIImproveSummary} className="btn-secondary" style={{ fontSize: '0.78rem', padding: '4px 10px' }}>
                  <Sparkles size={14} color="var(--accent-cyan)" />
                  <span>AI Auto-Enhance</span>
                </button>
              </div>

              <textarea
                rows={4}
                value={editableResume.summary}
                onChange={(e) => handleFieldChange('summary', e.target.value)}
              />
            </div>

            <div className="glass-card" style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px' }}>
                Technical Skills & Tools
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                {editableResume.skills.technical.map((skill, idx) => (
                  <span
                    key={idx}
                    className="badge badge-cyan"
                    style={{ padding: '6px 12px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>{skill}</span>
                    <Trash2
                      size={12}
                      style={{ cursor: 'pointer', opacity: 0.7 }}
                      onClick={() => handleRemoveSkill(idx)}
                    />
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="Add skill (e.g. Docker, GraphQL, PyTorch)"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                />
                <button onClick={handleAddSkill} className="btn-secondary" style={{ fontSize: '0.85rem', flexShrink: 0 }}>
                  <Plus size={16} /> Add Skill
                </button>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                  Work Experience ({editableResume.experience.length})
                </h3>

                <button onClick={handleAddExperience} className="btn-primary" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
                  <Plus size={14} /> Add Position
                </button>
              </div>

              <div style={{ display: 'grid', gap: '16px' }}>
                {editableResume.experience.map(exp => (
                  <div
                    key={exp.id}
                    style={{
                      background: 'var(--bg-card-hover)',
                      border: '1px solid var(--border-glass)',
                      borderRadius: '12px',
                      padding: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginBottom: '10px' }}>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => handleUpdateExperience(exp.id, 'role', e.target.value)}
                        placeholder="Role Title"
                        style={{ fontWeight: 700 }}
                      />
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => handleUpdateExperience(exp.id, 'company', e.target.value)}
                        placeholder="Company"
                      />
                      <button
                        onClick={() => handleRemoveExperience(exp.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--accent-red)', cursor: 'pointer' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => handleUpdateExperience(exp.id, 'duration', e.target.value)}
                        placeholder="Dates (e.g. 2022 - Present)"
                      />
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => handleUpdateExperience(exp.id, 'location', e.target.value)}
                        placeholder="Location"
                      />
                    </div>

                    <div style={{ marginBottom: '8px' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>
                        Achievement Bullet Points:
                      </label>
                      {exp.bullets.map((b, bIdx) => (
                        <div key={bIdx} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                          <textarea
                            rows={2}
                            value={b}
                            onChange={(e) => handleUpdateBullet(exp.id, bIdx, e.target.value)}
                          />
                          <button
                            onClick={() => handleRemoveBullet(exp.id, bIdx)}
                            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button onClick={() => handleAddBullet(exp.id)} className="btn-secondary" style={{ fontSize: '0.78rem', padding: '4px 10px' }}>
                      <Plus size={12} /> Add Bullet Point
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        <div
          id="printable-resume"
          style={{
            background: previewStyles.bg,
            color: previewStyles.textMain,
            border: `1px solid ${previewStyles.border}`,
            borderRadius: '16px',
            padding: '40px',
            boxShadow: isMinimal ? '0 10px 30px rgba(0,0,0,0.08)' : '0 20px 40px rgba(0,0,0,0.5)',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          <div style={{ borderBottom: `2px solid ${previewStyles.accent1}`, paddingBottom: '20px', marginBottom: '24px' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: previewStyles.textMain, letterSpacing: '-0.5px' }}>
              {editableResume.candidateName}
            </h1>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: previewStyles.accent1, marginBottom: '10px' }}>
              {editableResume.title}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.85rem', color: previewStyles.textBody }}>
              <span>📧 {editableResume.email}</span>
              <span>📞 {editableResume.phone}</span>
              <span>📍 {editableResume.location}</span>
              {editableResume.linkedin && <span>🔗 {editableResume.linkedin}</span>}
            </div>
          </div>

          {editableResume.summary && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: previewStyles.accent2, marginBottom: '8px' }}>
                Executive Profile
              </h2>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: previewStyles.textBody }}>
                {editableResume.summary}
              </p>
            </div>
          )}

          {editableResume.skills.technical.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: previewStyles.accent1, marginBottom: '10px' }}>
                Technical Competencies
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {editableResume.skills.technical.map((skill, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: previewStyles.badgeBg,
                      border: `1px solid ${previewStyles.border}`,
                      color: previewStyles.badgeText,
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: 600
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: previewStyles.accent2, marginBottom: '14px' }}>
              Professional Experience
            </h2>

            <div style={{ display: 'grid', gap: '20px' }}>
              {editableResume.experience.map(exp => (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: previewStyles.textMain }}>{exp.role}</h3>
                    <span style={{ fontSize: '0.82rem', color: previewStyles.accent1, fontWeight: 600 }}>{exp.duration}</span>
                  </div>

                  <div style={{ fontSize: '0.88rem', color: previewStyles.textMuted, marginBottom: '8px' }}>
                    <strong>{exp.company}</strong> • {exp.location}
                  </div>

                  <ul style={{ paddingLeft: '18px', display: 'grid', gap: '6px' }}>
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx} style={{ fontSize: '0.88rem', color: previewStyles.textBody, lineHeight: 1.5 }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', borderTop: `1px solid ${previewStyles.border}`, paddingTop: '16px' }}>
            <div>
              <h2 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: previewStyles.accent1, marginBottom: '8px' }}>
                Education
              </h2>
              {editableResume.education.map((edu, idx) => (
                <div key={idx} style={{ fontSize: '0.85rem', color: previewStyles.textBody }}>
                  <strong>{edu.degree}</strong>
                  <div style={{ color: previewStyles.textMuted }}>{edu.institution} ({edu.year})</div>
                </div>
              ))}
            </div>

            {editableResume.certifications.length > 0 && (
              <div>
                <h2 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: previewStyles.accent2, marginBottom: '8px' }}>
                  Certifications
                </h2>
                {editableResume.certifications.map((cert, idx) => (
                  <div key={idx} style={{ fontSize: '0.85rem', color: previewStyles.textBody }}>
                    • {cert}
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
