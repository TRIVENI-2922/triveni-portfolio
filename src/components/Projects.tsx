import React, { useState } from 'react';
import {
  FolderCode,
  Github,
  ExternalLink,
  Sparkles,
  Layers,
  CheckCircle2,
  Edit3,
  Plus,
  X,
  Trash2,
  Save,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [projectList, setProjectList] = useState<Project[]>(projectsData);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [showManageModal, setShowManageModal] = useState(false);

  // Form state for project modal
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formTags, setFormTags] = useState('');
  const [formFeatures, setFormFeatures] = useState('');
  const [formGithub, setFormGithub] = useState('');
  const [formDemo, setFormDemo] = useState('');

  const openAddModal = () => {
    setIsAddingNew(true);
    setEditingProject(null);
    setFormTitle('');
    setFormDesc('');
    setFormCategory('Full Stack');
    setFormTags('React, TypeScript, Node.js');
    setFormFeatures('Feature 1, Feature 2, Feature 3');
    setFormGithub('https://github.com/TRIVENI-2922');
    setFormDemo('[ADD LIVE DEMO LINK HERE]');
    setShowManageModal(true);
  };

  const openEditModal = (proj: Project) => {
    setIsAddingNew(false);
    setEditingProject(proj);
    setFormTitle(proj.title || proj.name || '');
    setFormDesc(proj.description || '');
    setFormCategory(proj.category || 'Full Stack');
    setFormTags(proj.tags?.join(', ') || '');
    setFormFeatures(proj.features?.join('\n') || proj.highlights?.join('\n') || '');
    setFormGithub(proj.githubUrl || 'https://github.com/TRIVENI-2922');
    setFormDemo(proj.liveDemoUrl || proj.liveUrl || '[ADD LIVE DEMO LINK HERE]');
    setShowManageModal(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = formTags.split(',').map((t) => t.trim()).filter(Boolean);
    const featureArray = formFeatures.split('\n').map((f) => f.trim()).filter(Boolean);

    if (isAddingNew) {
      const newProj: Project = {
        id: `project-${Date.now()}`,
        title: formTitle,
        name: formTitle,
        description: formDesc,
        category: formCategory,
        tags: tagArray,
        features: featureArray,
        highlights: featureArray,
        githubUrl: formGithub,
        liveDemoUrl: formDemo,
        liveUrl: formDemo,
        featured: true,
      };
      setProjectList([newProj, ...projectList]);
    } else if (editingProject) {
      const updatedList = projectList.map((p) => {
        if (p.id === editingProject.id) {
          return {
            ...p,
            title: formTitle,
            name: formTitle,
            description: formDesc,
            category: formCategory,
            tags: tagArray,
            features: featureArray,
            highlights: featureArray,
            githubUrl: formGithub,
            liveDemoUrl: formDemo,
            liveUrl: formDemo,
          };
        }
        return p;
      });
      setProjectList(updatedList);
    }
    setShowManageModal(false);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to remove this project?')) {
      setProjectList(projectList.filter((p) => p.id !== id));
      if (editingProject?.id === id) {
        setShowManageModal(false);
      }
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-20 relative bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <FolderCode className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono">
            Featured Works & Applications
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight">
              Projects & Web Applications
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all hover:text-cyan-300"
            >
              <Plus className="w-4 h-4 text-cyan-400" />
              <span>Add / Edit Project</span>
            </button>

            <a
              href="https://github.com/TRIVENI-2922"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-800 transition-all"
            >
              <Github className="w-4 h-4 text-slate-200" />
              <span>GitHub Repositories</span>
            </a>
          </div>
        </div>

        {/* Bento Grid Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectList.map((proj) => {
            const projectTitle = proj.title || proj.name || 'Untitled Project';
            const featureList = proj.features || proj.highlights || [];
            const tagList = proj.tags || proj.technologies || [];

            return (
              <div
                key={proj.id}
                className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-7 shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group relative"
              >
                <div>
                  {/* Top Category Badge & Edit button */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-xs font-mono font-medium text-cyan-400">
                      <Layers className="w-3.5 h-3.5" />
                      {proj.category || 'Full Stack'}
                    </span>

                    <button
                      onClick={() => openEditModal(proj)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Edit project details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white font-display mb-3 group-hover:text-cyan-300 transition-colors">
                    {projectTitle}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 font-normal">
                    {proj.description}
                  </p>

                  {/* Features Bullet List */}
                  {featureList.length > 0 && (
                    <div className="mb-6 space-y-2 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
                      <h4 className="text-[11px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">
                        Key Features & Capabilities:
                      </h4>
                      {featureList.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  {/* Technologies Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {tagList.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Actions Links */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <a
                      href={proj.githubUrl || 'https://github.com/TRIVENI-2922'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 hover:text-white border border-slate-700 transition-all"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>

                    <a
                      href={proj.liveDemoUrl || proj.liveUrl || '[ADD LIVE DEMO LINK HERE]'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-md shadow-cyan-500/15 transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Edit / Add Project Modal */}
      {showManageModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>{isAddingNew ? 'Add New Project' : 'Edit Project Details'}</span>
              </h3>
              <button
                onClick={() => setShowManageModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Project Title</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  required
                  placeholder="e.g. E-Commerce Drop-Off Tracker"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                <input
                  type="text"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  placeholder="e.g. Full Stack / IoT"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Description</label>
                <textarea
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  required
                  rows={3}
                  placeholder="Short summary of what the project does..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Technologies (comma separated)</label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="React, TypeScript, Express, Firebase"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Key Features (one per line)</label>
                <textarea
                  value={formFeatures}
                  onChange={(e) => setFormFeatures(e.target.value)}
                  rows={3}
                  placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">GitHub URL</label>
                  <input
                    type="text"
                    value={formGithub}
                    onChange={(e) => setFormGithub(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Live Demo URL</label>
                  <input
                    type="text"
                    value={formDemo}
                    onChange={(e) => setFormDemo(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                {!isAddingNew && editingProject && (
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(editingProject.id)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 flex items-center gap-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Project</span>
                  </button>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => setShowManageModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Project</span>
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
