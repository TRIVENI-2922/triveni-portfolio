import React from 'react';
import { User, GraduationCap, Award, BookOpen, Target, Sparkles, CheckCircle2, Linkedin } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlightPoints = [
    'B.Tech AI & Data Science Student (2023–2027) at Dhanalakshmi Srinivasan University',
    'Maintains strong academic record with 7.60 CGPA',
    'Specializes in Full Stack Web Development (React.js, Node.js, Express, Databases)',
    'Practical exposure to Mobile & iOS Development (Swift, SwiftUI concepts)',
    'Solid knowledge of Artificial Intelligence & Data Science fundamentals (Python, Scikit-learn)',
    'Passionate about building responsive, real-world full stack applications',
  ];

  return (
    <section id="about" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <User className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono">
            Professional Overview
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight mb-8">
          About Me
        </h2>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Narrative Card (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h3 className="text-xl font-bold text-white font-display">
                  {personalData.name}
                </h3>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {personalData.fullAbout}
              </p>

              {/* Highlights Check List */}
              <div className="space-y-2.5 pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase font-mono mb-3">
                  Key Developer Profile Strengths
                </h4>
                {highlightPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Details Cards (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            {/* Education Summary Card */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 text-cyan-400">
                <GraduationCap className="w-24 h-24" />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-display">Education Status</h4>
                  <span className="text-xs text-slate-400">2023 – 2027</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-cyan-300 mb-1">
                {personalData.degree}
              </p>
              <p className="text-xs text-slate-300 mb-2">
                {personalData.university}
              </p>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 text-xs text-slate-200 border border-slate-700">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>CGPA: <strong>{personalData.cgpa}</strong></span>
              </div>
            </div>

            {/* Career Focus Card */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-display">Career Direction</h4>
                  <span className="text-xs text-slate-400">Target Roles & Interests</span>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-200 leading-relaxed">
                Aiming for <strong>Fresher & Entry-Level Developer</strong> positions across Full Stack Web Development, Frontend, Backend, App Development, and AI software engineering.
              </p>
            </div>

            {/* Location & Quick Contact Card */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 shadow-xl sm:col-span-2 lg:col-span-1 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono text-slate-400 block">Location</span>
                <span className="text-xs font-semibold text-slate-200">{personalData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-blue-400 bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center gap-1.5 transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="#contact"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
