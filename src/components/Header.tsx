'use client';

import React from 'react';
import {
  Sparkles,
  FileSearch,
  Zap,
  FileText,
  TrendingUp,
  Sliders,
  Edit3,
  Palette,
  HelpCircle
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  overallScore: number;
  atsScore: number;
  candidateName: string;
  jobTitle: string;
  theme: string;
  onThemeChange: (theme: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  overallScore,
  atsScore,
  candidateName,
  jobTitle,
  theme,
  onThemeChange
}) => {
  return (
    <header style={{ borderBottom: '1px solid var(--border-glass)', background: 'var(--bg-card)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '16px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-purple) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px var(--border-glow)'
            }}>
              <Sparkles size={22} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.5px' }}>
                  ResuMatch <span className="gradient-text">AI</span>
                </h1>
                <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>PRO 2.0</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Targeting: <strong style={{ color: 'var(--accent-cyan)' }}>{jobTitle}</strong> | <span style={{ color: 'var(--text-sub)' }}>{candidateName}</span>
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.04)', padding: '6px 12px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
              <Palette size={16} color="var(--accent-cyan)" />
              <select
                value={theme}
                onChange={(e) => onThemeChange(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-main)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0,
                  width: 'auto'
                }}
              >
                <option value="light" style={{ background: '#f8fafc', color: '#000' }}>☀️ Crisp Light Mode</option>
                <option value="cyber" style={{ background: '#090d16', color: '#fff' }}>🌌 Cyber Glow (Dark)</option>
                <option value="emerald" style={{ background: '#051412', color: '#fff' }}>🌿 Emerald Luxe (Mint)</option>
                <option value="midnight" style={{ background: '#030712', color: '#fff' }}>🌑 Midnight Obsidian</option>
              </select>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.04)',
              padding: '6px 16px',
              borderRadius: '12px',
              border: '1px solid var(--border-glass)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Match Score</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: overallScore >= 80 ? 'var(--accent-emerald)' : overallScore >= 60 ? 'var(--accent-amber)' : 'var(--accent-red)' }}>
                  {overallScore}%
                </div>
              </div>
              <div style={{ height: '24px', width: '1px', background: 'var(--border-glass)' }} />
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>ATS Readability</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                  {atsScore}%
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('builder')}
              className="btn-primary"
              style={{ fontSize: '0.88rem' }}
            >
              <Edit3 size={16} />
              <span>Generate & Edit Resume</span>
            </button>
          </div>
        </div>

        <nav style={{ display: 'flex', gap: '8px', marginTop: '20px', overflowX: 'auto', paddingBottom: '4px' }}>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            <FileSearch size={18} />
            <span>Match Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('builder')}
            className={`tab-btn ${activeTab === 'builder' ? 'active' : ''}`}
          >
            <Edit3 size={18} />
            <span>AI Live Resume Builder</span>
          </button>

          <button
            onClick={() => setActiveTab('interview')}
            className={`tab-btn ${activeTab === 'interview' ? 'active' : ''}`}
          >
            <HelpCircle size={18} />
            <span>AI Interview Prep</span>
          </button>

          <button
            onClick={() => setActiveTab('matcher')}
            className={`tab-btn ${activeTab === 'matcher' ? 'active' : ''}`}
          >
            <Sliders size={18} />
            <span>Resume & JD Setup</span>
          </button>

          <button
            onClick={() => setActiveTab('optimizer')}
            className={`tab-btn ${activeTab === 'optimizer' ? 'active' : ''}`}
          >
            <Zap size={18} />
            <span>AI Bullet Optimizer</span>
          </button>

          <button
            onClick={() => setActiveTab('coverletter')}
            className={`tab-btn ${activeTab === 'coverletter' ? 'active' : ''}`}
          >
            <FileText size={18} />
            <span>AI Cover Letter</span>
          </button>

          <button
            onClick={() => setActiveTab('market')}
            className={`tab-btn ${activeTab === 'market' ? 'active' : ''}`}
          >
            <TrendingUp size={18} />
            <span>Market Insights</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
