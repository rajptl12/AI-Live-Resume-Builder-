'use client';

import React from 'react';
import { JobDescription } from '@/types';
import { MOCK_MARKET_INSIGHTS } from '@/lib/sampleData';
import { DollarSign, TrendingUp, Award, BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';

interface MarketInsightsProps {
  jd: JobDescription;
}

export const MarketInsights: React.FC<MarketInsightsProps> = ({ jd }) => {
  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span className="badge badge-emerald">MARKET INTELLIGENCE</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Real-time Compensation Benchmark</span>
        </div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
          Salary & Career Acceleration Benchmark
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-sub)' }}>
          Market Insights for <strong style={{ color: 'var(--accent-cyan)' }}>{jd.title}</strong> in {jd.location}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        
        <div className="glass-card-glow" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '10px', background: 'rgba(37, 99, 235, 0.12)' }}>
              <DollarSign size={24} color="var(--accent-cyan)" />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Estimated Base Salary</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                ${MOCK_MARKET_INSIGHTS.estimatedSalaryMin.toLocaleString()} - ${MOCK_MARKET_INSIGHTS.estimatedSalaryMax.toLocaleString()}
              </div>
            </div>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-sub)' }}>
            Top 15th percentile compensation band based on tech stack and seniority level.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '10px', background: 'rgba(5, 150, 105, 0.12)' }}>
              <TrendingUp size={24} color="var(--accent-emerald)" />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Job Demand</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
                {MOCK_MARKET_INSIGHTS.marketDemand} 🔥
              </div>
            </div>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-sub)' }}>
            High recruiter search volume with +24% YoY growth in role postings.
          </p>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={20} color="var(--accent-purple)" />
            <span>Highest Valued Industry Certifications</span>
          </h3>

          <ul style={{ listStyle: 'none', display: 'grid', gap: '12px' }}>
            {MOCK_MARKET_INSIGHTS.topCertifications.map((cert, idx) => (
              <li
                key={idx}
                style={{
                  background: 'var(--bg-card-hover)',
                  border: '1px solid var(--border-glass)',
                  padding: '12px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.88rem'
                }}
              >
                <ShieldCheck size={16} color="var(--accent-purple)" />
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={20} color="var(--accent-cyan)" />
            <span>Recommended Skill Gap Courses</span>
          </h3>

          <div style={{ display: 'grid', gap: '12px' }}>
            {MOCK_MARKET_INSIGHTS.recommendedCourses.map((course, idx) => (
              <a
                key={idx}
                href={course.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  textDecoration: 'none',
                  background: 'var(--bg-card-hover)',
                  border: '1px solid var(--border-glass)',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: 'var(--text-main)',
                  transition: 'all 0.2s ease'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--accent-cyan)' }}>{course.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{course.provider}</div>
                </div>

                <ExternalLink size={16} color="var(--text-muted)" />
              </a>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
