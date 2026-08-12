import React, { useState } from 'react';
import { X, Printer, Copy, Check, ExternalLink, Download, FileText, Sparkles, GraduationCap, Code2, Briefcase } from 'lucide-react';
import { personalData, projectsData, skillCategories, education } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const textResumeContent = `
===================================================================
${personalData.name.toUpperCase()}
${personalData.title}
Email: ${personalData.email} | Phone: ${personalData.phone}
Location: ${personalData.location}
GitHub: ${personalData.github} | Portfolio: ${personalData.portfolio}
LinkedIn: ${personalData.linkedin}
===================================================================

CAREER OBJECTIVE:
An ambitious B.Tech Artificial Intelligence & Data Science student seeking Fresher / Entry-Level Full Stack Developer, Frontend Developer, and Software Engineer opportunities. Passionate about building responsive web applications, mobile interfaces, and AI-driven solutions.

EDUCATION:
${education.degree} (${education.duration})
${education.institution}
CGPA: ${education.cgpa} | Location: ${education.location}

TECHNICAL SKILLS:
- Programming: Python, JavaScript, Java, Data Structures & Algorithms
- Frontend: HTML5, CSS3, JavaScript, React.js, Tailwind CSS, Vite, TypeScript
- Backend & DB: Node.js, Express.js, REST APIs, Firebase, Firestore, MySQL, SQLite
- Mobile & iOS: Swift, SwiftUI, Xcode, iOS Development
- AI & Data Science: Python, Pandas, Scikit-learn, Machine Learning
- Tools: Git, GitHub, VS Code, Netlify, Vercel

FEATURED PROJECTS:
${projectsData
  .map(
    (p) => `
* ${p.title || p.name} (${p.category})
  ${p.description}
  Tech Stack: ${p.tags?.join(', ') || p.technologies?.join(', ')}
  GitHub: ${p.githubUrl}
`
  )
  .join('')}
===================================================================
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(textResumeContent.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-auto max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-display">
                {personalData.name} - Official Resume
              </h3>
              <p className="text-xs text-slate-400">Recruiter-ready document view</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toolbar */}
        <div className="py-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 shrink-0 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-950 border border-slate-800 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-blue-400" />}
              <span>{copied ? 'Copied!' : 'Copy Text CV'}</span>
            </button>
          </div>

          <a
            href={personalData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-all"
          >
            <span>External PDF Link</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Printable Resume Canvas */}
        <div className="overflow-y-auto my-4 p-6 sm:p-8 bg-slate-950 rounded-2xl border border-slate-800 text-slate-200 text-xs sm:text-sm leading-relaxed space-y-6">
          
          {/* Header */}
          <div className="text-center pb-6 border-b border-slate-800">
            <h1 className="text-2xl font-extrabold text-white font-display uppercase tracking-tight">
              {personalData.name}
            </h1>
            <p className="text-cyan-400 font-bold mt-1 text-sm">
              {personalData.title}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-slate-400 mt-2 font-mono">
              <span>{personalData.email}</span>
              <span>•</span>
              <span>{personalData.phone}</span>
              <span>•</span>
              <span>{personalData.location}</span>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-cyan-300 mt-1 font-mono">
              <a href={personalData.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <span>•</span>
              <a href={personalData.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>
              <span>•</span>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono border-b border-slate-800 pb-1 mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Education
            </h2>
            <div className="flex justify-between items-start font-semibold text-white">
              <span>{education.degree}</span>
              <span className="font-mono text-slate-400 text-xs">{education.duration}</span>
            </div>
            <div className="text-slate-300 text-xs">{education.institution} — {education.location}</div>
            <div className="text-amber-300 text-xs font-semibold mt-1">CGPA: {education.cgpa}</div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono border-b border-slate-800 pb-1 mb-2 flex items-center gap-1.5">
              <Code2 className="w-4 h-4" /> Technical Competencies
            </h2>
            <div className="space-y-1.5 text-xs text-slate-300">
              {skillCategories.map((cat) => (
                <div key={cat.title}>
                  <strong className="text-slate-100 font-mono">{cat.title}:</strong>{' '}
                  {cat.skills.map((s) => s.name).join(', ')}
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono border-b border-slate-800 pb-1 mb-3 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4" /> Key Projects
            </h2>
            <div className="space-y-4">
              {projectsData.map((proj) => (
                <div key={proj.id} className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                  <div className="flex justify-between font-bold text-white text-xs">
                    <span>{proj.title || proj.name}</span>
                    <span className="font-mono text-[10px] text-cyan-300">{proj.category}</span>
                  </div>
                  <p className="text-slate-300 text-xs mt-1">{proj.description}</p>
                  <div className="text-[11px] text-slate-400 mt-1 font-mono">
                    Technologies: {proj.tags?.join(', ') || proj.technologies?.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between shrink-0">
          <span>Note: To update resume link, edit <code className="text-cyan-300 font-mono">resumeUrl</code> in <code className="text-cyan-300 font-mono">portfolioData.ts</code></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl font-semibold text-white bg-slate-800 hover:bg-slate-700"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
