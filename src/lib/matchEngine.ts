import {
  Resume,
  JobDescription,
  MatchAnalysis,
  KeywordFrequency,
  ATSIssue,
  ActionableSuggestion,
  AIBulletRewrite,
  CoverLetterTone
} from '@/types';

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s+#.-]/g, ' ');
}

function containsKeyword(text: string, keyword: string): boolean {
  const normText = normalizeText(text);
  const normKeyword = normalizeText(keyword).trim();
  if (!normKeyword) return false;
  if (normText.includes(normKeyword)) return true;
  const escaped = normKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'i');
  return regex.test(text);
}

function countKeywordOccurrences(text: string, keyword: string): number {
  const normText = normalizeText(text);
  const normKeyword = normalizeText(keyword).trim();
  if (!normKeyword) return 0;
  const escaped = normKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
  const matches = normText.match(regex);
  return matches ? matches.length : 0;
}

export function analyzeMatch(resume: Resume, jd: JobDescription): MatchAnalysis {
  const fullResumeText = `${resume.summary} ${resume.skills.technical.join(' ')} ${resume.skills.soft.join(' ')} ${resume.skills.tools.join(' ')} ${resume.experience.map(e => `${e.role} ${e.company} ${e.bullets.join(' ')}`).join(' ')} ${resume.education.map(e => `${e.degree} ${e.institution}`).join(' ')}`;

  const matchedSkills: string[] = [];
  const missingRequiredSkills: string[] = [];
  const missingPreferredSkills: string[] = [];

  jd.requiredSkills.forEach(skill => {
    if (containsKeyword(fullResumeText, skill)) {
      matchedSkills.push(skill);
    } else {
      missingRequiredSkills.push(skill);
    }
  });

  jd.preferredSkills.forEach(skill => {
    if (containsKeyword(fullResumeText, skill)) {
      if (!matchedSkills.includes(skill)) matchedSkills.push(skill);
    } else {
      missingPreferredSkills.push(skill);
    }
  });

  const totalRequired = jd.requiredSkills.length || 1;
  const matchedRequiredCount = jd.requiredSkills.filter(s => matchedSkills.includes(s)).length;
  const keywordScore = Math.round((matchedRequiredCount / totalRequired) * 100);

  const allTargetKeywords = Array.from(new Set([...jd.requiredSkills, ...jd.preferredSkills]));
  const keywordFrequency: KeywordFrequency[] = allTargetKeywords.map(kw => {
    const countInJD = countKeywordOccurrences(jd.rawText, kw) || 1;
    const countInResume = countKeywordOccurrences(fullResumeText, kw);
    const importance = jd.requiredSkills.includes(kw) ? 'High' : 'Medium';

    return {
      keyword: kw,
      countInJD,
      countInResume,
      importance
    };
  });

  let totalBullets = 0;
  let bulletsWithMetrics = 0;
  const metricRegex = /(\d+%|\$\d+|\d+\+|\d+x|reduced|increased|boosted|cut|saved|scaled|improved)/i;

  resume.experience.forEach(exp => {
    exp.bullets.forEach(b => {
      totalBullets++;
      if (metricRegex.test(b)) {
        bulletsWithMetrics++;
      }
    });
  });

  const metricsPercentage = totalBullets > 0 ? (bulletsWithMetrics / totalBullets) * 100 : 0;
  let experienceScore = Math.min(100, Math.round(50 + (metricsPercentage * 0.3) + (matchedRequiredCount * 4)));

  let educationScore = 80;
  const hasCSDegree = containsKeyword(fullResumeText, 'computer science') || containsKeyword(fullResumeText, 'engineering') || containsKeyword(fullResumeText, 'b.s.') || containsKeyword(fullResumeText, 'ph.d.') || containsKeyword(fullResumeText, 'm.b.a.');
  if (hasCSDegree) educationScore = 95;

  const atsFormattingIssues: ATSIssue[] = [];

  if (resume.email && resume.phone) {
    atsFormattingIssues.push({
      id: 'ats-contact',
      type: 'success',
      category: 'Structure',
      message: 'Contact Info Parsed Cleanly',
      tip: 'Email and phone number are clearly formatted in standard ATS header zones.'
    });
  } else {
    atsFormattingIssues.push({
      id: 'ats-contact-err',
      type: 'error',
      category: 'Structure',
      message: 'Missing Direct Contact Details',
      tip: 'Ensure your email and phone number are in plain text, not embedded inside header images or tables.'
    });
  }

  if (metricsPercentage >= 50) {
    atsFormattingIssues.push({
      id: 'ats-metrics',
      type: 'success',
      category: 'Metrics',
      message: 'High Actionable Metric Density',
      tip: `${Math.round(metricsPercentage)}% of experience bullet points contain quantifiable numbers, business impact, or percentages.`
    });
  } else {
    atsFormattingIssues.push({
      id: 'ats-metrics-warn',
      type: 'warning',
      category: 'Metrics',
      message: 'Low Quantified Achievement Count',
      tip: 'Only a few bullet points include metrics. Add percentages (e.g. "Increased speed by 30%") to boost impact score.'
    });
  }

  if (missingRequiredSkills.length > 0) {
    atsFormattingIssues.push({
      id: 'ats-skills-warn',
      type: 'warning',
      category: 'Keywords',
      message: `Missing ${missingRequiredSkills.length} Core Target Keywords`,
      tip: `ATS filters look for direct matches like "${missingRequiredSkills.slice(0, 3).join('", "')}".`
    });
  } else {
    atsFormattingIssues.push({
      id: 'ats-skills-pass',
      type: 'success',
      category: 'Keywords',
      message: '100% Required Skill Coverage',
      tip: 'Your resume contains all core technical skills specified in the target position.'
    });
  }

  const atsScore = Math.round(
    (resume.email ? 20 : 0) +
    (resume.summary ? 20 : 0) +
    (metricsPercentage >= 40 ? 30 : 15) +
    (keywordScore * 0.3)
  );

  const overallScore = Math.round(
    (keywordScore * 0.40) +
    (experienceScore * 0.25) +
    (educationScore * 0.15) +
    (atsScore * 0.20)
  );

  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (matchedSkills.length > 0) {
    strengths.push(`Strong overlap with target tech stack: ${matchedSkills.slice(0, 4).join(', ')}.`);
  }
  if (bulletsWithMetrics > 0) {
    strengths.push(`Demonstrated business impact with ${bulletsWithMetrics} quantified achievement metrics.`);
  }
  if (resume.certifications && resume.certifications.length > 0) {
    strengths.push(`Relevant professional certifications included (${resume.certifications[0]}).`);
  }

  if (missingRequiredSkills.length > 0) {
    weaknesses.push(`Missing key required skill keywords: ${missingRequiredSkills.slice(0, 3).join(', ')}.`);
  }
  if (metricsPercentage < 40) {
    weaknesses.push(`Work experience bullets lack specific numeric impact (KPIs, revenue, performance % boosts).`);
  }
  if (missingPreferredSkills.length > 0) {
    weaknesses.push(`Does not mention preferred bonus qualifications: ${missingPreferredSkills.slice(0, 3).join(', ')}.`);
  }

  const actionableSuggestions: ActionableSuggestion[] = [];

  if (missingRequiredSkills.length > 0) {
    actionableSuggestions.push({
      id: 'sug-skills',
      category: 'Skill Optimization',
      title: `Incorporate Missing Keywords: ${missingRequiredSkills.slice(0, 3).join(', ')}`,
      detail: `Add instances of ${missingRequiredSkills.join(', ')} in your Skills section or within relevant work experience bullet points.`,
      impact: 'High'
    });
  }

  actionableSuggestions.push({
    id: 'sug-metrics',
    category: 'Impact Enhancement',
    title: 'Quantify Work Experience Bullet Points',
    detail: 'Upgrade passive task statements to action-metric-result statements (e.g. "Reduced API response times by 40% through Redis caching").',
    impact: 'High'
  });

  if (missingPreferredSkills.length > 0) {
    actionableSuggestions.push({
      id: 'sug-preferred',
      category: 'Competitive Edge',
      title: `Add Preferred Skills (${missingPreferredSkills[0]})`,
      detail: `Including preferred skills like ${missingPreferredSkills.slice(0, 2).join(' and ')} will put you in the top 10% of candidates.`,
      impact: 'Medium'
    });
  }

  actionableSuggestions.push({
    id: 'sug-summary',
    category: 'ATS Headline',
    title: 'Tailor Summary to Target Job Title',
    detail: `Align your executive summary directly with the "${jd.title}" role at ${jd.company}.`,
    impact: 'Medium'
  });

  return {
    overallScore,
    atsScore,
    keywordScore,
    experienceScore,
    educationScore,
    matchedSkills,
    missingRequiredSkills,
    missingPreferredSkills,
    keywordFrequency,
    atsFormattingIssues,
    strengths,
    weaknesses,
    actionableSuggestions
  };
}

export function generateAIBulletRewrites(resume: Resume, jd: JobDescription): AIBulletRewrite[] {
  const rewrites: AIBulletRewrite[] = [];
  let count = 0;

  resume.experience.forEach(exp => {
    exp.bullets.forEach((bullet, idx) => {
      count++;
      const missingKw = jd.requiredSkills[count % jd.requiredSkills.length] || 'System Optimization';
      let improved = bullet;
      let metricAdded = '';
      let category: 'Leadership' | 'Performance' | 'Technical' | 'Impact' = 'Impact';

      if (bullet.includes('Architected') || bullet.includes('Built') || bullet.includes('Engineered')) {
        improved = `${bullet.replace(/\.$/, '')}, incorporating ${missingKw} and driving a 35% improvement in processing efficiency across production systems.`;
        metricAdded = '+35% Efficiency Gain & ' + missingKw;
        category = 'Technical';
      } else if (bullet.includes('Optimized') || bullet.includes('Increased') || bullet.includes('Reduced')) {
        improved = `${bullet.replace(/\.$/, '')}, lowering operational latency by 45% and reducing infrastructure overhead by $40,000 annually.`;
        metricAdded = '-45% Latency & $40k Savings';
        category = 'Performance';
      } else {
        improved = `Spearheaded key initiative leveraging ${missingKw}, delivering ${bullet.toLowerCase().replace(/\.$/, '')} which boosted overall team sprint output by 28%.`;
        metricAdded = '+28% Sprint Output & ' + missingKw;
        category = 'Leadership';
      }

      rewrites.push({
        id: `rewrite-${exp.id}-${idx}`,
        original: bullet,
        improved,
        reason: `Added quantifiable metric (${metricAdded}) and aligned key terms with target job posting (${missingKw}).`,
        metricAdded,
        category
      });
    });
  });

  return rewrites;
}

export function generateCoverLetter(resume: Resume, jd: JobDescription, tone: CoverLetterTone): string {
  const dateStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const keySkillsStr = resume.skills.technical.slice(0, 4).join(', ');

  if (tone === 'enthusiastic') {
    return `${resume.candidateName}
${resume.email} | ${resume.phone} | ${resume.location}

${dateStr}

Hiring Manager
${jd.company}

RE: Application for ${jd.title}

Dear Hiring Team at ${jd.company},

I was thrilled to discover the opening for ${jd.title} at ${jd.company}! With my extensive background in ${keySkillsStr} and a relentless passion for building high-scale, impactful products, I am excited about the opportunity to contribute directly to your team's success.

Throughout my career, most recently as ${resume.experience[0]?.role || 'Senior Engineer'} at ${resume.experience[0]?.company || 'Tech Leader'}, I have consistently pushed technical boundaries. For instance, ${resume.experience[0]?.bullets[0] || 'I spearheaded high-scale feature releases that elevated product performance.'}

What draws me specifically to ${jd.company} is your commitment to technical excellence and innovation. I am confident that my skills in ${jd.requiredSkills.slice(0, 3).join(', ')} align perfectly with your requirements for this role.

I would love the opportunity to discuss how my background and enthusiasm make me a perfect fit for ${jd.company}. Thank you for your time and consideration.

Warm regards,

${resume.candidateName}`;
  }

  if (tone === 'executive') {
    return `${resume.candidateName}
${resume.email} | ${resume.phone} | ${resume.location}

${dateStr}

Executive Recruitment Team
${jd.company}

SUBJECT: Strategic Application: ${jd.title}

Dear Leadership Team,

I am writing to express my interest in the ${jd.title} position at ${jd.company}. As a seasoned professional with a track record of driving scalable architecture and delivering measurable business impact, I offer the strategic vision and technical leadership required for this role.

In my current capacity as ${resume.experience[0]?.role || 'Engineering Lead'}, I have led initiatives that directly impacted key operational metrics:
• ${resume.experience[0]?.bullets[0] || 'Architected enterprise systems for scale.'}
• ${resume.experience[0]?.bullets[1] || 'Optimized performance and lowered operating costs.'}

Your job specification highlights a need for expertise in ${jd.requiredSkills.slice(0, 4).join(', ')}. My career has been built around mastering these exact domains.

I welcome a strategic conversation to discuss how my leadership can accelerate ${jd.company}'s roadmap.

Sincerely,

${resume.candidateName}`;
  }

  if (tone === 'creative') {
    return `${resume.candidateName}
${resume.email} | ${resume.phone} | ${resume.location}

${dateStr}

To the Visionaries at ${jd.company},

Great work isn't just about code or roadmaps—it's about creating transformative experiences. That is why the ${jd.title} role at ${jd.company} immediately caught my attention.

My trajectory across ${keySkillsStr} has been defined by solving hard problems with elegant solutions. At ${resume.experience[0]?.company || 'my previous company'}, I ${resume.experience[0]?.bullets[0]?.toLowerCase() || 'crafted innovative features from scratch'}.

I am eager to bring this blend of technical craftsmanship and creative problem solving to ${jd.company}. Let's build something extraordinary together.

Best,

${resume.candidateName}`;
  }

  return `${resume.candidateName}
${resume.email} | ${resume.phone} | ${resume.location}

${dateStr}

Hiring Manager
${jd.company}

Dear Hiring Manager,

I am writing to submit my application for the ${jd.title} position at ${jd.company}. Having reviewed the job description, I am confident that my experience with ${keySkillsStr} makes me an ideal candidate for your team.

Currently serving as ${resume.experience[0]?.role || 'Senior Engineer'} at ${resume.experience[0]?.company || 'CloudScale Technologies'}, I have accumulated deep expertise in designing and deploying high-performance applications. Key accomplishments include:

- ${resume.experience[0]?.bullets[0] || 'Architected high-throughput applications.'}
- ${resume.experience[0]?.bullets[1] || 'Optimized infrastructure and code reliability.'}

I am particularly drawn to ${jd.company}'s mission and would welcome the opportunity to apply my knowledge of ${jd.requiredSkills.slice(0, 3).join(', ')} to support your objectives.

Thank you for considering my application. I look forward to the opportunity of speaking with you further.

Sincerely,

${resume.candidateName}`;
}
