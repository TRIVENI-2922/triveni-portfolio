import React from 'react';
import {
  Code2,
  Terminal,
  Globe,
  Server,
  Database,
  Smartphone,
  Cpu,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  // Helper to choose category icon
  const getCategoryIcon = (id?: string) => {
    switch (id) {
      case 'programming':
        return <Terminal className="w-4 h-4 text-cyan-400" />;
      case 'frontend':
        return <Globe className="w-4 h-4 text-blue-400" />;
      case 'backend':
        return <Server className="w-4 h-4 text-indigo-400" />;
      case 'database':
        return <Database className="w-4 h-4 text-teal-400" />;
      case 'mobile':
        return <Smartphone className="w-4 h-4 text-sky-400" />;
      case 'aids':
        return <Cpu className="w-4 h-4 text-violet-400" />;
      case 'tools':
        return <Wrench className="w-4 h-4 text-amber-400" />;
      default:
        return <Code2 className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Code2 className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">
            Technical Stack
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight">
              Technical Skills & Competencies
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Practical Hands-on Exposure & Coursework</span>
          </div>
        </div>

        {/* Grid of Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.id || category.title}
              className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 hover:border-slate-700 rounded-3xl p-6 shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Category Title Header */}
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-800/80">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-slate-700 transition-colors">
                    {getCategoryIcon(category.id)}
                  </div>
                  <h3 className="text-sm font-bold tracking-wider text-slate-200 uppercase font-mono">
                    {category.title}
                  </h3>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        skill.highlight
                          ? 'bg-slate-950 text-cyan-300 border border-cyan-500/25 hover:border-cyan-400/50 shadow-xs'
                          : 'bg-slate-950/80 text-slate-300 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-subtle" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Count indicator */}
              <div className="mt-5 pt-3 border-t border-slate-800/40 text-[10px] font-mono text-slate-400 flex justify-between items-center">
                <span>{category.skills.length} Technologies</span>
                <span className="text-cyan-400/80 font-bold">● Active Usage</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
