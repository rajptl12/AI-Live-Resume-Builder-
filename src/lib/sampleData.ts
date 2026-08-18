import { Resume, JobDescription, MarketInsight } from '@/types';

export const SAMPLE_RESUMES: Resume[] = [
  {
    id: 'resume-fullstack',
    title: 'Senior Full-Stack Engineer Resume',
    candidateName: 'Alex Mercer',
    email: 'alex.mercer@dev.io',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA (Open to Remote)',
    linkedin: 'linkedin.com/in/alexmercer-dev',
    summary: 'High-performing Senior Full-Stack Engineer with 6+ years of experience architecting cloud-native web applications using Next.js, React, Node.js, TypeScript, and AWS. Proven track record of boosting system speed by 60% and leading high-velocity engineering teams.',
    skills: {
      technical: ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'REST APIs', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'TailwindCSS'],
      soft: ['Cross-functional Leadership', 'Agile Methodology', 'Problem Solving', 'System Design', 'Code Reviews'],
      tools: ['Git', 'GitHub Actions', 'Vercel', 'Datadog', 'Jira', 'Figma']
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Senior Full Stack Engineer',
        company: 'CloudScale Technologies',
        duration: '2022 - Present',
        location: 'San Francisco, CA',
        bullets: [
          'Architected micro-frontend architecture using Next.js 14 App Router, cutting page load time by 55% for over 1.2M monthly active users.',
          'Engineered real-time data streaming pipelines with WebSocket and Redis, scaling system throughput to 25,000 requests/sec.',
          'Mentored 5 junior and mid-level engineers, enforcing TypeScript strict mode and automated CI/CD unit test coverage (92%+).'
        ]
      },
      {
        id: 'exp-2',
        role: 'Full Stack Software Developer',
        company: 'Nexus Digital Labs',
        duration: '2019 - 2022',
        location: 'Austin, TX',
        bullets: [
          'Built customer-facing SaaS dashboards in React, Node.js, and PostgreSQL, generating $4.5M in annual recurring revenue (ARR).',
          'Optimized SQL database query execution plans, reducing server database latency by 40%.',
          'Implemented OAuth2.0 authentication and RBAC permissions across 8 microservices.'
        ]
      }
    ],
    education: [
      {
        degree: 'B.S. in Computer Science',
        institution: 'University of California, Berkeley',
        year: '2019'
      }
    ],
    certifications: ['AWS Certified Solutions Architect – Associate', 'Certified Kubernetes Application Developer (CKAD)'],
    rawText: `Alex Mercer | Senior Full-Stack Engineer
Email: alex.mercer@dev.io | Phone: +1 (555) 234-5678 | San Francisco, CA
Summary: High-performing Senior Full-Stack Engineer with 6+ years of experience architecting cloud-native web applications using Next.js, React, Node.js, TypeScript, and AWS. Proven track record of boosting system speed by 60%.
Skills: React, Next.js, TypeScript, Node.js, GraphQL, REST APIs, PostgreSQL, Redis, Docker, AWS, TailwindCSS, Agile, System Design, Git, Docker, Kubernetes.
Experience:
- Senior Full Stack Engineer at CloudScale Technologies (2022-Present): Architected micro-frontend architecture using Next.js 14 App Router, cutting page load time by 55% for 1.2M users. Engineered real-time WebSocket Redis pipelines for 25k req/sec. Mentored 5 engineers.
- Full Stack Software Developer at Nexus Digital Labs (2019-2022): Built SaaS dashboards with React, Node.js, PostgreSQL for $4.5M ARR. Optimized SQL database queries by 40%.
Education: B.S. in Computer Science, UC Berkeley (2019).
Certifications: AWS Certified Solutions Architect, CKAD.`
  },
  {
    id: 'resume-ai',
    title: 'AI & Machine Learning Engineer Resume',
    candidateName: 'Dr. Sophia Lin',
    email: 'sophia.lin@ai-research.org',
    phone: '+1 (555) 876-5432',
    location: 'Seattle, WA',
    linkedin: 'linkedin.com/in/sophialin-ai',
    summary: 'AI Specialist & ML Engineer with 5+ years specializing in Large Language Models (LLMs), PyTorch, RAG architectures, Vector Databases, and Python microservices. Published author in NeurIPS & ICML.',
    skills: {
      technical: ['Python', 'PyTorch', 'TensorFlow', 'LLMs', 'LangChain', 'LlamaIndex', 'Pinecone', 'FastAPI', 'Transformers', 'Docker', 'CUDA'],
      soft: ['Research & Innovation', 'Data-Driven Problem Solving', 'Technical Writing', 'Algorithm Design'],
      tools: ['Hugging Face', 'Jupyter', 'Weights & Biases', 'MLflow', 'Git', 'AWS SageMaker']
    },
    experience: [
      {
        id: 'exp-ai-1',
        role: 'Senior Machine Learning Engineer',
        company: 'Apex AI Research',
        duration: '2021 - Present',
        location: 'Seattle, WA',
        bullets: [
          'Designed enterprise Retrieval-Augmented Generation (RAG) system with LlamaIndex & Pinecone, improving document retrieval accuracy to 94.2%.',
          'Fine-tuned open-source 70B parameter LLMs using QLoRA, reducing inferencing costs by $120,000 annually while maintaining benchmark quality.',
          'Built production FastAPI microservices deployed on Kubernetes, serving 500+ QPS with sub-100ms latency.'
        ]
      }
    ],
    education: [
      {
        degree: 'Ph.D. in Artificial Intelligence',
        institution: 'University of Washington',
        year: '2021'
      }
    ],
    certifications: ['DeepLearning.AI Deep Learning Specialization', 'AWS Certified Machine Learning – Specialty'],
    rawText: `Dr. Sophia Lin | AI & Machine Learning Engineer
Email: sophia.lin@ai-research.org | Seattle, WA
Summary: AI Specialist & ML Engineer with 5+ years specializing in Large Language Models (LLMs), PyTorch, RAG architectures, Vector Databases, and Python microservices.
Skills: Python, PyTorch, TensorFlow, LLMs, LangChain, LlamaIndex, Pinecone, FastAPI, Transformers, Docker, CUDA, MLflow, Hugging Face, AWS SageMaker.
Experience:
- Senior ML Engineer at Apex AI Research (2021-Present): Designed enterprise RAG system with LlamaIndex & Pinecone achieving 94.2% accuracy. Fine-tuned 70B parameter LLMs with QLoRA saving $120k/yr. Built FastAPI microservices serving 500+ QPS.
Education: Ph.D. in AI, University of Washington (2021).`
  },
  {
    id: 'resume-pm',
    title: 'Senior Product Manager Resume',
    candidateName: 'Marcus Vance',
    email: 'marcus.vance@product.com',
    phone: '+1 (555) 345-6789',
    location: 'New York, NY',
    linkedin: 'linkedin.com/in/marcusvance-pm',
    summary: 'Data-driven Senior Product Manager with 7+ years delivering high-growth fintech and B2B SaaS products. Led product vision from 0 to 1, increasing user retention by 38% and driving $12M revenue growth.',
    skills: {
      technical: ['Product Strategy', 'Roadmapping', 'A/B Testing', 'SQL', 'Mixpanel', 'Google Analytics 4', 'User Research', 'Wireframing'],
      soft: ['Stakeholder Management', 'Strategic Thinking', 'Agile/Scrum', 'Executive Presentation', 'Customer Empathy'],
      tools: ['Jira', 'Linear', 'Amplitude', 'Figma', 'Notion', 'Productboard']
    },
    experience: [
      {
        id: 'exp-pm-1',
        role: 'Senior Product Manager',
        company: 'FinPulse Pay',
        duration: '2020 - Present',
        location: 'New York, NY',
        bullets: [
          'Led cross-functional team of 14 engineers and designers to launch AI-driven payment fraud prevention suite, saving $3.2M in annual fraud losses.',
          'Increased product adoption rate by 42% through streamlined onboarding UX and data-backed feature iterations.',
          'Owned product roadmap and quarterly OKRs aligned with C-suite revenue targets.'
        ]
      }
    ],
    education: [
      {
        degree: 'M.B.A.',
        institution: 'Columbia Business School',
        year: '2020'
      }
    ],
    certifications: ['Certified Scrum Product Owner (CSPO)', 'Pragmatic Institute Certified (PMC-III)'],
    rawText: `Marcus Vance | Senior Product Manager
Email: marcus.vance@product.com | New York, NY
Summary: Data-driven Senior Product Manager with 7+ years delivering high-growth fintech products. Led product vision from 0 to 1, boosting user retention by 38%.
Skills: Product Strategy, Roadmapping, A/B Testing, SQL, Mixpanel, User Research, Wireframing, Agile, Stakeholder Management, Figma, Amplitude, Jira.
Experience:
- Senior Product Manager at FinPulse Pay (2020-Present): Launched AI payment fraud prevention suite saving $3.2M. Boosted product adoption by 42%. Owned product roadmap and OKRs.`
  }
];

export const SAMPLE_JOB_DESCRIPTIONS: JobDescription[] = [
  {
    id: 'jd-frontend-lead',
    title: 'Senior / Lead Next.js & React Engineer',
    company: 'Vercel Ecosystem Partner / TechCorp Solutions',
    location: 'San Francisco, CA (Hybrid / Remote)',
    salaryRange: '$165,000 - $200,000 / year + Equity',
    workType: 'Remote / Flexible',
    minYearsExperience: 5,
    requiredSkills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs', 'GraphQL', 'TailwindCSS', 'System Design', 'Performance Optimization'],
    preferredSkills: ['Redis', 'Docker', 'AWS', 'CI/CD Pipelines', 'State Management (Zustand/Redux)', 'WebSockets'],
    rawText: `About the Role:
We are looking for a Senior / Lead Next.js & React Engineer to architect and build next-generation enterprise frontend applications. You will work directly with product and design teams to deliver ultra-fast, modern user experiences.

Responsibilities:
- Build server-side rendered (SSR) and statically generated web apps using Next.js 14 App Router, TypeScript, and TailwindCSS.
- Optimize web vitals (LCP, FID, CLS) to ensure top-tier performance across devices.
- Design scalable frontend architectures, state management patterns, and robust REST/GraphQL APIs.
- Write clean, maintainable code backed by automated testing (Jest, Cypress) and continuous integration (CI/CD).
- Mentor team members and drive frontend engineering best practices.

Requirements:
- 5+ years of software engineering experience with strong mastery of JavaScript, TypeScript, React, and Next.js.
- Strong proficiency in modern styling tools (TailwindCSS, CSS Modules) and Responsive Web Design.
- Hands-on experience with Node.js, REST APIs, GraphQL, and cloud deployment (Vercel, AWS).
- Experience with Docker, Redis, and WebSockets is a big plus.
- Bachelor's degree in Computer Science or equivalent practical experience.`
  },
  {
    id: 'jd-ai-engineer',
    title: 'Senior AI & LLM Systems Engineer',
    company: 'NeuralFlow AI Labs',
    location: 'Seattle, WA (Remote Available)',
    salaryRange: '$180,000 - $230,000 / year + Stock Options',
    workType: 'Remote',
    minYearsExperience: 4,
    requiredSkills: ['Python', 'PyTorch', 'LLMs', 'LangChain', 'LlamaIndex', 'RAG Architectures', 'Vector Databases', 'FastAPI', 'Docker'],
    preferredSkills: ['Pinecone', 'CUDA', 'QLoRA / Fine-tuning', 'Kubernetes', 'Hugging Face', 'AWS SageMaker'],
    rawText: `About NeuralFlow AI:
We are pioneering generative AI infrastructure for enterprise decision making. We are seeking a Senior AI & LLM Systems Engineer to scale our Retrieval-Augmented Generation (RAG) engine.

Key Responsibilities:
- Architect enterprise-grade RAG pipelines utilizing LangChain, LlamaIndex, PyTorch, and Vector Databases (Pinecone, Qdrant).
- Fine-tune open-source LLMs (Llama 3, Mistral) for domain-specific tasks using QLoRA and PEFT techniques.
- Deploy low-latency Python FastAPI microservices on Kubernetes with sub-100ms response targets.
- Optimize inference speeds and reduce GPU compute costs across AWS SageMaker and CUDA environments.

Qualifications:
- 4+ years of professional ML/AI engineering experience with deep expertise in Python, PyTorch, and LLMs.
- Proven track record building RAG applications and working with Vector DBs.
- Proficiency in Docker containerization, FastAPI, and ML model deployment pipelines.
- Advanced degree (M.S. or Ph.D.) in CS, AI, or related quantitative field preferred.`
  },
  {
    id: 'jd-staff-pm',
    title: 'Staff Product Manager – AI & SaaS Platform',
    company: 'FinPulse Scale',
    location: 'New York, NY (Hybrid)',
    salaryRange: '$175,000 - $215,000 / year',
    workType: 'Hybrid',
    minYearsExperience: 6,
    requiredSkills: ['Product Strategy', 'Roadmapping', 'A/B Testing', 'SQL', 'Mixpanel', 'User Research', 'Agile/Scrum', 'Stakeholder Management'],
    preferredSkills: ['Figma', 'Amplitude', 'Fintech Domain', 'AI Integration Experience', 'OKRs Management'],
    rawText: `Position Overview:
FinPulse Scale is hiring a Staff Product Manager to lead our flagship AI-driven enterprise platform. You will translate customer needs into game-changing product capabilities.

What You Will Do:
- Formulate 12-month product vision, strategic roadmap, and metrics-driven OKRs.
- Collaborate closely with Engineering, UX Design, and Executive Leadership to ship high-impact features.
- Conduct data analysis using SQL, Mixpanel, and Amplitude to uncover insights and validate hypothesis with A/B tests.
- Engage with enterprise clients for qualitative user research and product discovery.

What We Look For:
- 6+ years as a Product Manager delivering SaaS or Fintech products.
- Mastery of product analytics tools (SQL, Mixpanel, Amplitude) and data-informed decision making.
- Outstanding communication and stakeholder management skills.
- CSPO certification or MBA is an asset.`
  }
];

export const MOCK_MARKET_INSIGHTS: MarketInsight = {
  estimatedSalaryMin: 165000,
  estimatedSalaryMax: 210000,
  marketDemand: 'Very High',
  topCertifications: [
    'AWS Certified Solutions Architect',
    'OpenAI Certified Developer / LLM Specialist',
    'Meta Front-End Developer Professional'
  ],
  recommendedCourses: [
    {
      name: 'Advanced Next.js App Router Masterclass',
      provider: 'Frontend Masters',
      url: 'https://frontendmasters.com'
    },
    {
      name: 'Building Production RAG Systems with LLMs',
      provider: 'DeepLearning.AI',
      url: 'https://deeplearning.ai'
    },
    {
      name: 'Enterprise System Design & Microservices Architecture',
      provider: 'Educative.io',
      url: 'https://educative.io'
    }
  ]
};
