'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Header } from '@/components/Header';
import { MatchDashboard } from '@/components/MatchDashboard';
import { ResumeUploader } from '@/components/ResumeUploader';
import { JobMatcher } from '@/components/JobMatcher';
import { AIOptimizer } from '@/components/AIOptimizer';
import { CoverLetterGen } from '@/components/CoverLetterGen';
import { MarketInsights } from '@/components/MarketInsights';
import { ResumeEditorGenerator } from '@/components/ResumeEditorGenerator';
import { InterviewPrep } from '@/components/InterviewPrep';

import { SAMPLE_RESUMES, SAMPLE_JOB_DESCRIPTIONS } from '@/lib/sampleData';
import { analyzeMatch } from '@/lib/matchEngine';
import { Resume, JobDescription } from '@/types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [currentResume, setCurrentResume] = useState<Resume>(SAMPLE_RESUMES[0]);
  const [currentJD, setCurrentJD] = useState<JobDescription>(SAMPLE_JOB_DESCRIPTIONS[0]);
  const [theme, setTheme] = useState<string>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const analysis = useMemo(() => {
    return analyzeMatch(currentResume, currentJD);
  }, [currentResume, currentJD]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        overallScore={analysis.overallScore}
        atsScore={analysis.atsScore}
        candidateName={currentResume.candidateName}
        jobTitle={currentJD.title}
        theme={theme}
        onThemeChange={setTheme}
      />

      <main style={{ flex: 1, maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '24px' }}>
        
        {activeTab === 'dashboard' && (
          <MatchDashboard
            analysis={analysis}
            resume={currentResume}
            jd={currentJD}
            onNavigateToOptimizer={() => setActiveTab('optimizer')}
            onNavigateToCoverLetter={() => setActiveTab('coverletter')}
            onResumeUpdate={setCurrentResume}
          />
        )}

        {activeTab === 'builder' && (
          <ResumeEditorGenerator
            resume={currentResume}
            jd={currentJD}
            onResumeUpdate={setCurrentResume}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewPrep
            resume={currentResume}
            jd={currentJD}
          />
        )}

        {activeTab === 'matcher' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
            <ResumeUploader
              currentResume={currentResume}
              onResumeChange={setCurrentResume}
              onNavigateToOptimizer={() => setActiveTab('optimizer')}
            />
            <JobMatcher
              currentJD={currentJD}
              onJDChange={setCurrentJD}
            />
          </div>
        )}

        {activeTab === 'optimizer' && (
          <AIOptimizer
            resume={currentResume}
            jd={currentJD}
            onResumeUpdate={setCurrentResume}
          />
        )}

        {activeTab === 'coverletter' && (
          <CoverLetterGen
            resume={currentResume}
            jd={currentJD}
          />
        )}

        {activeTab === 'market' && (
          <MarketInsights
            jd={currentJD}
          />
        )}

      </main>

      <footer style={{ borderTop: '1px solid var(--border-glass)', padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '40px', background: 'var(--bg-card)' }}>
        ResuMatch AI PRO 2.0 • Pro-Level Next.js AI Resume & Job Description Engine • Built with TypeScript & Custom CSS
      </footer>

    </div>
  );
}
