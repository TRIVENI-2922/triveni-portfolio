import React, { useState } from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2, Plus, Sparkles, X, Trash2, Save } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import { ExperienceItem } from '../types';

export const Experience: React.FC = () => {
  const [expList, setExpList] = useState<ExperienceItem[]>(experienceData);
  const [showModal, setShowModal] = useState(false);
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form state
  const [formRole, setFormRole] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formPeriod, setFormPeriod] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formHighlights, setFormHighlights] = useState('');

  const openAddModal = () => {
    setIsAddingNew(true);
    setEditingExp(null);
    setFormRole('');
    setFormCompany('');
    setFormPeriod('2023 – Present');
    setFormDesc('');
    setFormHighlights('');
    setShowModal(true);
  };

  const openEditModal = (item: ExperienceItem) => {
    setIsAddingNew(false);
    setEditingExp(item);
    setFormRole(item.role);
    setFormCompany(item.company);
    setFormPeriod(item.period || item.duration || '');
    setFormDesc(item.description);
    setFormHighlights(item.highlights?.join('\n') || '');
    setShowModal(true);
  };

  const handleSaveExp = (e: React.FormEvent) => {
    e.preventDefault();
    const highlightArray = formHighlights.split('\n').map((h) => h.trim()).filter(Boolean);

    if (isAddingNew) {
      const newExp: ExperienceItem = {
        id: `exp-${Date.now()}`,
        role: formRole,
        company: formCompany,
        period: formPeriod,
        duration: formPeriod,
        description: formDesc,
        highlights: highlightArray,
        isPlaceholder: false,
      };
      setExpList([...expList, newExp]);
    } else if (editingExp) {
      const updated = expList.map((item) => {
        if (item.id === editingExp.id) {
          return {
            ...item,
            role: formRole,
            company: formCompany,
            period: formPeriod,
            duration: formPeriod,
            description: formDesc,
            highlights: highlightArray,
            isPlaceholder: false,
          };
        }
        return item;
      });
      setExpList(updated);
    }
    setShowModal(false);
  };

  const handleDeleteExp = (id: string) => {
    if (confirm('Remove this experience entry?')) {
      setExpList(expList.filter((e) => e.id !== id));
      setShowModal(false);
    }
  };

  return (
    <section id="internships" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
            <Briefcase className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold tracking-widest text-sky-400 uppercase font-mono">
            Practical Exposure & Internships
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight">
              Work & Practical Experience
            </h2>
          </div>

          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all hover:text-sky-300 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 text-sky-400" />
            <span>Add Experience Entry</span>
          </button>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {expList.map((item) => {
            const duration = item.period || item.duration || '2023 – Present';

            return (
              <div
                key={item.id}
                className={`bg-slate-900/80 backdrop-blur-xl border rounded-3xl p-6 sm:p-8 shadow-xl transition-all duration-300 ${
                  item.isPlaceholder
                    ? 'border-dashed border-slate-700/80'
                    : 'border-slate-800 hover:border-sky-500/30'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display mb-1">
                      {item.role}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-semibold text-cyan-400">
                      <Building2 className="w-4 h-4" />
                      <span>{item.company}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" />
                      {duration}
                    </span>

                    <button
                      onClick={() => openEditModal(item)}
                      className="text-xs font-medium text-slate-400 hover:text-white px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <div className="space-y-2 pt-3 border-t border-slate-800/80">
                    <h4 className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                      Key Responsibilities & Outcomes:
                    </h4>
                    {item.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>{isAddingNew ? 'Add Experience Entry' : 'Edit Experience Entry'}</span>
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveExp} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Role / Position Title</label>
                <input
                  type="text"
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value)}
                  required
                  placeholder="e.g. Frontend Developer Intern"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Company / Organization</label>
                <input
                  type="text"
                  value={formCompany}
                  onChange={(e) => setFormCompany(e.target.value)}
                  required
                  placeholder="e.g. Tech Solutions Pvt Ltd / Practical Projects"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Period / Duration</label>
                <input
                  type="text"
                  value={formPeriod}
                  onChange={(e) => setFormPeriod(e.target.value)}
                  placeholder="e.g. Jun 2024 – Aug 2024"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Description</label>
                <textarea
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  rows={2}
                  placeholder="Overview of your responsibilities..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Key Accomplishments (one per line)</label>
                <textarea
                  value={formHighlights}
                  onChange={(e) => setFormHighlights(e.target.value)}
                  rows={3}
                  placeholder="Accomplishment 1&#10;Accomplishment 2"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                {!isAddingNew && editingExp && (
                  <button
                    type="button"
                    onClick={() => handleDeleteExp(editingExp.id)}
                    className="px-3 py-1.5 rounded-xl font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-3 py-1.5 rounded-xl text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl font-semibold text-white bg-sky-600 hover:bg-sky-500 flex items-center gap-1"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
