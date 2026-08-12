import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, BookOpen, Target, CheckCircle2 } from 'lucide-react';
import { education } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-16 sm:py-20 relative bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold tracking-widest text-teal-400 uppercase font-mono">
            Academic Background
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight mb-10">
          Education
        </h2>

        {/* Bento Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Main Degree Details (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-xs font-mono font-semibold text-teal-300">
                  <Calendar className="w-3.5 h-3.5" />
                  {education.duration}
                </span>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-300">
                  <Award className="w-3.5 h-3.5" />
                  <span>CGPA: {education.cgpa}</span>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display mb-2">
                {education.degree}
              </h3>

              <div className="text-base font-semibold text-cyan-300 mb-2 flex items-center gap-2">
                <span>{education.institution}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{education.location}</span>
              </div>

              {/* Career Focus Callout (Replaces Target Roles) */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 mb-6">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-teal-400 uppercase tracking-wider mb-1">
                  <Target className="w-4 h-4" />
                  <span>Career Focus</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 font-medium">
                  {education.careerFocus}
                </p>
              </div>

              {/* Key Academic Highlights */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">
                  Academic Highlights:
                </h4>
                {education.highlights?.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Coursework Badge Grid (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-950/80 p-6 rounded-2xl border border-slate-800/80">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-slate-300 tracking-wider mb-4 pb-3 border-b border-slate-800">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Relevant Coursework</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {education.relevantCourses?.map((course) => (
                  <div
                    key={course}
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 flex items-center gap-2 hover:border-slate-700 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span className="truncate">{course}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
