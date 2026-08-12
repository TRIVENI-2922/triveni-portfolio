import React, { useState } from 'react';
import {
  Award,
  ExternalLink,
  Plus,
  Sparkles,
  Building2,
  Calendar,
  X,
  Trash2,
  Save,
  CheckCircle2,
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import { Certification } from '../types';

export const Certifications: React.FC = () => {
  const [certList, setCertList] = useState<Certification[]>(certificationsData);
  const [showModal, setShowModal] = useState(false);
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formIssuer, setFormIssuer] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formUrl, setFormUrl] = useState('');

  const openAddModal = () => {
    setIsAddingNew(true);
    setEditingCert(null);
    setFormTitle('');
    setFormIssuer('');
    setFormDate('2024');
    setFormDesc('');
    setFormUrl('[ADD CERTIFICATE LINK HERE]');
    setShowModal(true);
  };

  const openEditModal = (cert: Certification) => {
    setIsAddingNew(false);
    setEditingCert(cert);
    setFormTitle(cert.title || cert.name || '');
    setFormIssuer(cert.issuer || cert.organization || cert.issuingOrganization || '');
    setFormDate(cert.date || '');
    setFormDesc(cert.description || '');
    setFormUrl(cert.credentialUrl || cert.certificateUrl || cert.certificateLink || '[ADD CERTIFICATE LINK HERE]');
    setShowModal(true);
  };

  const handleSaveCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAddingNew) {
      const newCert: Certification = {
        id: `cert-${Date.now()}`,
        title: formTitle,
        name: formTitle,
        issuer: formIssuer,
        organization: formIssuer,
        issuingOrganization: formIssuer,
        date: formDate,
        description: formDesc,
        credentialUrl: formUrl,
        certificateUrl: formUrl,
        certificateLink: formUrl,
        isPlaceholder: false,
      };
      setCertList([...certList, newCert]);
    } else if (editingCert) {
      const updated = certList.map((c) => {
        if (c.id === editingCert.id) {
          return {
            ...c,
            title: formTitle,
            name: formTitle,
            issuer: formIssuer,
            organization: formIssuer,
            issuingOrganization: formIssuer,
            date: formDate,
            description: formDesc,
            credentialUrl: formUrl,
            certificateUrl: formUrl,
            certificateLink: formUrl,
            isPlaceholder: false,
          };
        }
        return c;
      });
      setCertList(updated);
    }
    setShowModal(false);
  };

  const handleDeleteCert = (id: string) => {
    if (confirm('Remove this certification entry?')) {
      setCertList(certList.filter((c) => c.id !== id));
      setShowModal(false);
    }
  };

  return (
    <section id="certifications" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Award className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold tracking-widest text-amber-400 uppercase font-mono">
            Credentials & Achievements
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight">
              Certifications & Training
            </h2>
          </div>

          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all hover:text-amber-300 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Add Certification</span>
          </button>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certList.map((cert) => {
            const certTitle = cert.title || cert.name || 'Certification Record';
            const certIssuer = cert.issuer || cert.organization || cert.issuingOrganization || 'Issuing Body';
            const certLink = cert.credentialUrl || cert.certificateUrl || cert.certificateLink || '[ADD CERTIFICATE LINK HERE]';

            return (
              <div
                key={cert.id}
                className={`bg-slate-900/80 backdrop-blur-xl border rounded-3xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group ${
                  cert.isPlaceholder
                    ? 'border-dashed border-slate-700/80'
                    : 'border-slate-800 hover:border-amber-500/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                      <Award className="w-5 h-5" />
                    </div>

                    <span className="flex items-center gap-1 text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {cert.date || '2024'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-display mb-2 group-hover:text-amber-300 transition-colors">
                    {certTitle}
                  </h3>

                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-3">
                    <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{certIssuer}</span>
                  </div>

                  {cert.description && (
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <a
                    href={certLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => openEditModal(cert)}
                    className="text-xs font-medium text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-950 border border-slate-800"
                  >
                    Edit
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{isAddingNew ? 'Add Certification' : 'Edit Certification'}</span>
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCert} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Certification Name</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  required
                  placeholder="e.g. Meta Front-End Developer Certificate"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Issuing Organization</label>
                <input
                  type="text"
                  value={formIssuer}
                  onChange={(e) => setFormIssuer(e.target.value)}
                  required
                  placeholder="e.g. Coursera / Meta / NPTEL"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Date Issued</label>
                <input
                  type="text"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  placeholder="2024"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Description / Summary</label>
                <textarea
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  rows={2}
                  placeholder="Brief summary of topics covered..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Credential URL</label>
                <input
                  type="text"
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  placeholder="[ADD CERTIFICATE LINK HERE]"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                {!isAddingNew && editingCert && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCert(editingCert.id)}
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
                    className="px-4 py-1.5 rounded-xl font-semibold text-white bg-amber-600 hover:bg-amber-500 flex items-center gap-1"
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
