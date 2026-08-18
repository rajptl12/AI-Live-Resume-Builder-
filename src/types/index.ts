export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface ResumeSkills {
  technical: string[];
  soft: string[];
  tools: string[];
}

export interface Resume {
  id: string;
  title: string;
  candidateName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  summary: string;
  skills: ResumeSkills;
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  rawText: string;
}

export interface JobDescription {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryRange: string;
  workType: string;
  rawText: string;
  requiredSkills: string[];
  preferredSkills: string[];
  minYearsExperience: number;
}

export interface KeywordFrequency {
  keyword: string;
  countInJD: number;
  countInResume: number;
  importance: 'High' | 'Medium' | 'Low';
}

export interface ATSIssue {
  id: string;
  type: 'success' | 'warning' | 'error';
  category: 'Structure' | 'Keywords' | 'Formatting' | 'Metrics';
  message: string;
  tip: string;
}

export interface ActionableSuggestion {
  id: string;
  category: string;
  title: string;
  detail: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface MatchAnalysis {
  overallScore: number;
  atsScore: number;
  keywordScore: number;
  experienceScore: number;
  educationScore: number;
  matchedSkills: string[];
  missingRequiredSkills: string[];
  missingPreferredSkills: string[];
  keywordFrequency: KeywordFrequency[];
  atsFormattingIssues: ATSIssue[];
  strengths: string[];
  weaknesses: string[];
  actionableSuggestions: ActionableSuggestion[];
}

export interface AIBulletRewrite {
  id: string;
  original: string;
  improved: string;
  reason: string;
  metricAdded: string;
  category: 'Leadership' | 'Performance' | 'Technical' | 'Impact';
}

export type CoverLetterTone = 'professional' | 'enthusiastic' | 'executive' | 'creative';

export interface MarketInsight {
  estimatedSalaryMin: number;
  estimatedSalaryMax: number;
  marketDemand: 'Very High' | 'High' | 'Moderate';
  topCertifications: string[];
  recommendedCourses: Array<{ name: string; provider: string; url: string }>;
}
