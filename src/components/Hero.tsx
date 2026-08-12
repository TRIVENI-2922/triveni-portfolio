import React from 'react';
import {
  Github,
  Linkedin,
  FileText,
  FolderCode,
  Mail,
  GraduationCap,
  MapPin,
  Sparkles,
  ArrowRight,
  Code2,
  Terminal,
} from 'lucide-react';
import { personalData } from '../data/portfolioData';
import { ProfilePhoto } from './ProfilePhoto';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Background Radial Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/10 via-blue-600/10 to-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Bento Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Hero Card (8 Cols) */}
          <div className="lg:col-span-8 bg-slate-900/80 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl flex flex-col justify-between relative overflow-hidden group">
            {/* Subtle top accent border line */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />

            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-semibold text-cyan-400 mb-6 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Open for Fresher & Entry-Level Developer Roles</span>
              </div>

              {/* Greeting & Name */}
              <p className="text-sm font-semibold text-cyan-400 font-mono tracking-wide uppercase mb-2">
                Hi, I'm
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display mb-3 leading-tight">
                {personalData.name}
              </h1>

              <div className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent mb-5 font-display">
                {personalData.title}
              </div>

              {/* Introduction Paragraph */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl font-normal">
                I am a B.Tech Artificial Intelligence & Data Science student passionate about Full Stack Web Development, Application Development, iOS Development, Artificial Intelligence and Data Science. I enjoy building responsive, user-friendly and real-world applications using modern technologies.
              </p>
            </div>

            {/* Action Buttons & Socials */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all active:scale-95"
              >
                <FolderCode className="w-4 h-4" />
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition-all hover:text-white active:scale-95"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-slate-950/60 hover:bg-slate-900 border border-slate-800/90 transition-all"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Contact Me</span>
              </a>

              {/* Social Icons */}
              <div className="flex items-center gap-2 ml-auto sm:ml-0 pt-2 sm:pt-0">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-all"
                  title="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-blue-400 border border-slate-700/80 transition-all"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Side Profile Card (4 Cols) */}
          <div className="lg:col-span-4 bg-slate-900/80 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center justify-between relative overflow-hidden">
            
            {/* Top Badge */}
            <div className="w-full flex justify-between items-center text-xs text-slate-400 font-mono mb-4 pb-3 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                <Terminal className="w-3.5 h-3.5" /> developer.profile
              </span>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                DSU '27
              </span>
            </div>

            {/* Profile Photo Component */}
            <div className="my-2">
              <ProfilePhoto size="md" showUploadNote={true} />
            </div>

            {/* Sub-info Badges */}
            <div className="w-full space-y-2.5 mt-4 pt-4 border-t border-slate-800/80 text-left">
              <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60">
                <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                <div className="truncate">
                  <span className="block font-medium text-white truncate">{personalData.university}</span>
                  <span className="text-[11px] text-slate-400">CGPA: {personalData.cgpa} ({personalData.graduationYear})</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="truncate">{personalData.location}</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60">
                <Code2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="truncate font-mono text-[11px] text-cyan-300">
                  Full Stack • React • Node • iOS
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
