'use client';

import React, { useState } from 'react';
import { Resume, JobDescription } from '@/types';
import { HelpCircle, CheckCircle2, ChevronDown, ChevronUp, Sparkles, Copy, Check, MessageSquare } from 'lucide-react';

interface InterviewPrepProps {
  resume: Resume;
  jd: JobDescription;
}

interface QuestionItem {
  id: string;
  category: 'Technical' | 'Behavioral' | 'System Design' | 'Leadership';
  question: string;
  suggestedAnswer: string;
  starBreakdown: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
}

export const InterviewPrep: React.FC<InterviewPrepProps> = ({ resume, jd }) => {
  const [expandedId, setExpandedId] = useState<string>('q1');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const questions: QuestionItem[] = [
    {
      id: 'q1',
      category: 'Technical',
      question: `How would you architect a high-throughput frontend application using ${jd.requiredSkills[0] || 'Next.js'} to handle 1M+ active users?`,
      suggestedAnswer: `I would utilize Next.js 14 App Router with Server-Side Rendering (SSR) for initial load performance, coupled with Edge middleware for localized caching. For real-time updates, I'd integrate WebSockets or SSE backed by Redis pub/sub.`,
      starBreakdown: {
        situation: `At ${resume.experience[0]?.company || 'CloudScale'}, we faced scaling issues with 1.2M monthly active users.`,
        task: `My task was to overhaul the frontend architecture to achieve sub-100ms LCP response times.`,
        action: `I migrated the codebase to Next.js App Router, implemented dynamic component streaming, and added Redis caching.`,
        result: `Reduced page load times by 55% and scaled system capacity to 25,000 requests/sec cleanly.`
      }
    },
    {
      id: 'q2',
      category: 'Behavioral',
      question: `Tell me about a time you had to resolve a high-stakes technical conflict between engineering and product requirements.`,
      suggestedAnswer: `I advocate for data-backed trade-off matrixes. When deadlines clash with architectural refactoring, I present product managers with quantitative performance data showing how initial technical debt will degrade user conversion rates long-term.`,
      starBreakdown: {
        situation: `Product wanted to release a feature in 2 weeks, but technical debt in SQL database queries was causing 2s latency.`,
        task: `I needed to align stakeholders on dedicating 3 days to query optimization without delaying critical launch milestones.`,
        action: `I benchmarked database execution plans, demonstrated a 40% speed drop to leadership, and proposed a phased rollout.`,
        result: `Successfully optimized query latency by 40% and launched on schedule with 0 downtime.`
      }
    },
    {
      id: 'q3',
      category: 'System Design',
      question: `Walk me through your strategy for integrating ${jd.requiredSkills[1] || 'TypeScript'} and automated testing across cross-functional engineering teams.`,
      suggestedAnswer: `I establish strict TypeScript compiler configurations combined with automated GitHub Actions CI/CD pipelines enforcing pre-commit hooks, 90%+ unit test coverage, and automated linting.`,
      starBreakdown: {
        situation: `Legacy JavaScript repositories were experiencing recurring runtime bugs during production deployments.`,
        task: `Targeted 90%+ type safety and test coverage across 8 active microservices.`,
        action: `Enforced TypeScript strict mode, authored core type definitions, and mentored 5 junior engineers on testing best practices.`,
        result: `Production runtime errors dropped by 80% within the first quarter.`
      }
    }
  ];

  const handleCopyAnswer = (answer: string, id: string) => {
    navigator.clipboard.writeText(answer);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span className="badge badge-purple">AI INTERVIEW COACH</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target Role: {jd.title} at {jd.company}</span>
        </div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
          STAR Method Interview Question Suite
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-sub)' }}>
          Tailored technical & behavioral interview questions generated directly from your resume and target job requirements.
        </p>
      </div>

      <div style={{ display: 'grid', gap: '16px' }}>
        {questions.map((q, idx) => {
          const isExpanded = expandedId === q.id;
          const isCopied = copiedId === q.id;

          return (
            <div
              key={q.id}
              className="glass-card"
              style={{
                padding: '20px',
                border: isExpanded ? '1px solid var(--accent-cyan)' : '1px solid var(--border-glass)'
              }}
            >
              <div
                onClick={() => setExpandedId(isExpanded ? '' : q.id)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(0, 242, 254, 0.12)' }}>
                    <HelpCircle size={20} color="var(--accent-cyan)" />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                      <span className="badge badge-purple" style={{ fontSize: '0.75rem' }}>Q{idx + 1}: {q.category}</span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{q.question}</div>
                  </div>
                </div>

                {isExpanded ? <ChevronUp size={20} color="var(--accent-cyan)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
              </div>

              {isExpanded && (
                <div style={{ marginTop: '18px', paddingTop: '16px', borderTop: '1px solid var(--border-glass)' }}>
                  
                  <div style={{ background: 'var(--bg-card-hover)', padding: '16px', borderRadius: '12px', marginBottom: '16px', border: '1px solid var(--border-glass)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MessageSquare size={14} /> Recommended Response Strategy:
                      </div>

                      <button
                        onClick={(e) => { e.stopPropagation(); handleCopyAnswer(q.suggestedAnswer, q.id); }}
                        className="btn-secondary"
                        style={{ fontSize: '0.78rem', padding: '4px 10px' }}
                      >
                        {isCopied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                        <span>{isCopied ? 'Copied' : 'Copy Response'}</span>
                      </button>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
                      "{q.suggestedAnswer}"
                    </p>
                  </div>

                  <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    🌟 STAR Method Story Breakdown:
                  </h4>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                    <div style={{ background: 'rgba(37, 99, 235, 0.06)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(37, 99, 235, 0.2)' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>S - Situation:</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-sub)', marginTop: '2px' }}>{q.starBreakdown.situation}</div>
                    </div>

                    <div style={{ background: 'rgba(124, 58, 237, 0.06)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-purple)' }}>T - Task:</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-sub)', marginTop: '2px' }}>{q.starBreakdown.task}</div>
                    </div>

                    <div style={{ background: 'rgba(217, 119, 6, 0.06)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(217, 119, 6, 0.2)' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-amber)' }}>A - Action:</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-sub)', marginTop: '2px' }}>{q.starBreakdown.action}</div>
                    </div>

                    <div style={{ background: 'rgba(5, 150, 105, 0.06)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(5, 150, 105, 0.2)' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>R - Result:</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-sub)', marginTop: '2px' }}>{q.starBreakdown.result}</div>
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
