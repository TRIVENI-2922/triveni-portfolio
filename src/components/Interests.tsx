import React from 'react';
import {
  Compass,
  Layers,
  Layout,
  Server,
  Globe,
  Smartphone,
  Apple,
  Cpu,
  BarChart3,
  Code,
} from 'lucide-react';
import { interestsData } from '../data/portfolioData';

export const Interests: React.FC = () => {
  // Helper function to map string icon names to Lucide icon components
  const getIcon = (name?: string) => {
    switch (name) {
      case 'Layers':
        return <Layers className="w-5 h-5 text-cyan-400" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-blue-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-indigo-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-teal-400" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-sky-400" />;
      case 'Apple':
        return <Apple className="w-5 h-5 text-slate-200" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-violet-400" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      default:
        return <Code className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="interests" className="py-16 sm:py-20 relative bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Compass className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold tracking-widest text-blue-400 uppercase font-mono">
            Domains & Specializations
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight">
              Interests & Development Areas
            </h2>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl leading-relaxed">
            I am interested in developing complete applications across web and mobile platforms, while continuously learning modern technologies in software development, Artificial Intelligence and Data Science.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {interestsData.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 hover:border-cyan-500/30 rounded-2xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 group-hover:scale-110 transition-transform">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                    {item.id}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white font-display mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                {item.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
