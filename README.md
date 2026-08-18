<div align="center">

# 🚀 ResuMatch AI PRO 2.0
### *AI-Powered Resume Builder, ATS Scoring Engine & Career Intelligence Suite*

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/new)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](CONTRIBUTING.md)

---

**ResuMatch AI** is a state-of-the-art career optimization platform engineered to bridge the gap between job seekers and Applicant Tracking Systems (ATS). Powered by advanced match algorithms, real-time interactive resume building, bullet optimization with metric injection, dynamic cover letter generation, and AI interview coaching.

[Features](#-features) • [Scoring Engine](#-how-the-matching-engine-works) • [Tech Stack](#%EF%B8%8F-tech-stack--architecture) • [Quick Start](#-quick-start-guide) • [Project Structure](#-project-structure) • [Deployment](#-deployment)

</div>

---

## 🌟 Features

| Feature | Description |
| :--- | :--- |
| 🎯 **ATS & Match Dashboard** | Real-time calculation of overall job match %, ATS readability score, keyword density analysis, missing required/preferred skill matrix, and actionable improvement recommendations. |
| 📝 **AI Live Resume Builder** | Interactive resume editor with live updates, section management (Experience, Skills, Education, Certifications), real-time score reactivity, and instant print/PDF export. |
| ⚡ **AI Bullet Optimizer** | Refactors passive work experience bullet points into high-impact achievement statements enriched with quantifiable business metrics (e.g., `%` efficiency, `$ ARR`, `ms latency`) and targeted job keywords. |
| ✉️ **Tailored Cover Letter Generator** | Generates customized, job-aligned cover letters across 4 distinct tones: **Professional**, **Enthusiastic**, **Executive**, and **Creative**. |
| 🎤 **AI Interview Prep & STAR Coach** | Creates role-tailored technical and behavioral interview questions paired with STAR-formatted (Situation, Task, Action, Result) model answers and key candidate highlights. |
| ⚙️ **Resume & JD Setup** | Easy text parsing, skill extraction, raw text comparison, and one-click switching between pre-loaded sample profiles (Full-Stack Engineer, AI/ML Specialist, Product Manager). |
| 📊 **Market Insights & Salary Benchmarks** | Role-specific market demand gauges, estimated salary ranges ($165k – $230k+), top industry certification suggestions, and recommended online courses. |
| 🎨 **Glassmorphism Multi-Theme UI** | Modern responsive design system featuring 4 themes: **Crisp Light**, **Cyber Glow (Dark)**, **Emerald Luxe (Mint)**, and **Midnight Obsidian**. |

---

## 🧠 How the Matching Engine Works

The core engine ([`src/lib/matchEngine.ts`](./src/lib/matchEngine.ts)) evaluates a candidate's resume against a target job description through a weighted 4-factor scoring algorithm:

$$\text{Overall Score} = (S_{\text{keyword}} \times 0.40) + (S_{\text{experience}} \times 0.25) + (S_{\text{education}} \times 0.15) + (S_{\text{ATS}} \times 0.20)$$

### 🔍 Breakdown of Scoring Factors

1. **Keyword Overlap Score ($S_{\text{keyword}}$)**: Compares required target skills from the Job Description against the resume text, calculating exact match rates and frequency distribution.
2. **Experience & Impact Score ($S_{\text{experience}}$)**: Scans work experience bullet points for quantifiable metric indicators (regex detection of percentages, dollar amounts, scale metrics, and growth verbs).
3. **Education Compatibility Score ($S_{\text{education}}$)**: Evaluates academic background for STEM, Computer Science, or relevant advanced degrees (Ph.D., M.B.A., B.S.).
4. **ATS Readability Score ($S_{\text{ATS}}$)**: Verifies structural compliance—checking header layout, email/phone parsing, summary presence, and metric density.

> [!TIP]
> Adding quantified numbers (e.g. *"boosted throughput by 35%"*) directly boosts your Experience and ATS Readability scores simultaneously!

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server & Client Components)
- **Library**: [React 18](https://reactjs.org/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: Pure CSS Design System ([`src/app/globals.css`](./src/app/globals.css)) with CSS Custom Properties, Glassmorphism backdrop filters, fluid grid systems, and custom keyframe animations.
- **Icons**: [Lucide React](https://lucide.dev/)
- **Delight Effects**: [Canvas Confetti](https://github.com/catdad/canvas-confetti)

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: `v18.x` or higher
- **npm**, **yarn**, or **pnpm**

### Installation Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/rajptl12/AI-Live-Resume-Builder.git
   cd "AI Resume & Job Matcher"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to launch the app.

---

## 📜 Available Scripts

In the project directory, you can run:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode at `http://localhost:3000` |
| `npm run build` | Builds the optimized production application bundle |
| `npm run start` | Starts the Next.js production server after building |
| `npm run lint` | Runs ESLint to check for syntax and code quality issues |

---

## 📂 Project Structure

```
AI-Live-Resume-Builder/
├── src/
│   ├── app/
│   │   ├── globals.css         # Design system tokens, glassmorphism, theme presets
│   │   ├── layout.tsx          # Root layout & Google Font (Outfit, Inter) configuration
│   │   └── page.tsx            # Main shell, global state & tab navigation switcher
│   ├── components/
│   │   ├── Header.tsx          # Top navigation bar, match score badges & theme selector
│   │   ├── MatchDashboard.tsx  # Match gauge, ATS report, keyword frequency & quick actions
│   │   ├── ResumeEditorGenerator.tsx # Live resume builder, section editor & PDF export
│   │   ├── InterviewPrep.tsx   # STAR interview question generator & prep guide
│   │   ├── ResumeUploader.tsx  # Resume text parser & skill extractor
│   │   ├── JobMatcher.tsx      # Job description reader & target requirement analyzer
│   │   ├── AIOptimizer.tsx     # Bullet point rewriter & metric injection engine
│   │   ├── CoverLetterGen.tsx  # Multi-tone dynamic cover letter generator
│   │   └── MarketInsights.tsx  # Salary benchmarks, demand metrics & course recommendations
│   ├── lib/
│   │   ├── matchEngine.ts      # Core scoring algorithms, keyword analyzer & rewriters
│   │   └── sampleData.ts       # Pre-built sample resumes & job descriptions
│   └── types/
│       └── index.ts            # TypeScript interfaces & type declarations
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## 💡 Workflow Diagram

```mermaid
flowchart LR
    A[Upload Resume / Paste JD] --> B[Run ATS Match Engine]
    B --> C[View Score & Skill Gaps]
    C --> D[Optimize Bullets with AI]
    C --> E[Build & Export PDF Resume]
    C --> F[Generate Cover Letter]
    C --> G[Practice STAR Interview Prep]
```

> [!NOTE]
> **Try Sample Profiles**: Don't have a resume handy? Click on the **Resume & JD Setup** tab to toggle between sample candidate profiles including **Senior Full-Stack Engineer**, **AI & ML Engineer**, and **Senior Product Manager**.

---

## 🌐 Deployment

### Deploy on Vercel

The easiest way to deploy ResuMatch AI is using the [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub / GitLab.
2. Import your repository into Vercel.
3. Vercel will automatically detect Next.js and configure build settings.
4. Click **Deploy**!

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the scoring algorithms, add export formats (e.g. DOCX, JSON Resume), or enhance the UI design:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
