import React, { useState } from 'react';
import { 
  Award, 
  FileText, 
  CheckCircle, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Briefcase, 
  GraduationCap,
  Layers,
  Mail,
  FolderOpen
} from 'lucide-react';
import { DOCUMENT_TEMPLATES } from '../data/templates';

export default function TemplateSelector({ onSelectTemplate, onOpenMailHistory, onOpenSaved, onLogout }) {
  const [selectedCategory, setSelectedCategory] = useState('all'); // 'all' | 'letters' | 'certificates'

  const filteredTemplates = DOCUMENT_TEMPLATES.filter((tmpl) => {
    if (selectedCategory === 'all') return true;
    return tmpl.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 flex flex-col justify-between selection:bg-amber-500 selection:text-black">
      {/* Top Navbar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between py-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-500 flex items-center justify-center text-slate-950 shadow-md">
            <Award className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="font-extrabold text-white text-base tracking-tight">
              Uttirna &bull; CodeDrift Studio
            </h2>
            <p className="text-[11px] text-slate-400">Certificates & Official Letters Generator</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSaved}
            className="flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-semibold transition cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Saved</span>
          </button>

          <button
            type="button"
            onClick={onOpenMailHistory}
            className="flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 font-semibold transition cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Mail History</span>
          </button>

          <button
            onClick={onLogout}
            className="text-xs px-3.5 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-400 hover:text-white transition cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Selection Area */}
      <div className="max-w-6xl w-full mx-auto my-auto py-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Step 1: Choose Document Type
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Select Document to Generate
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Create professional <strong className="text-blue-400">Internship Offer Letters</strong>, <strong className="text-emerald-400">Completion Letters</strong>, or <strong className="text-amber-400">Award Certificates</strong>. Everything is dynamic with manual editing & Excel bulk generation!
          </p>

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: 'All Documents (4)' },
              { id: 'letters', label: 'Official Letters (2)' },
              { id: 'certificates', label: 'Certificates (2)' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredTemplates.map((tmpl) => {
            const isLetter = tmpl.type === 'letter';

            return (
              <div
                key={tmpl.id}
                onClick={() => onSelectTemplate(tmpl)}
                className={`group bg-slate-900/90 border-2 rounded-3xl p-5 sm:p-6 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:scale-[1.015] ${tmpl.borderColor} flex flex-col justify-between`}
              >
                <div>
                  {/* Thumbnail */}
                  <div className={`relative w-full rounded-xl overflow-hidden border border-slate-700/60 shadow-lg group-hover:border-amber-400/60 transition-colors bg-white mb-5 ${
                    isLetter ? 'aspect-[210/160]' : 'aspect-[2000/1414]'
                  }`}>
                    {isLetter ? (
                      /* Realistic Letter Preview Thumbnail */
                      <div className="w-full h-full p-4 bg-white text-slate-900 flex flex-col justify-between select-none font-sans overflow-hidden">
                        <div className="space-y-1 text-[8px] sm:text-[9px]">
                          <div className="flex justify-between text-slate-500 font-mono">
                            <span>{tmpl.refNo}</span>
                            <span>{tmpl.date}</span>
                          </div>
                          <p className="font-extrabold text-slate-950 tracking-wider">UTTIRNA SERVICES LLP</p>
                          <p className="text-slate-600 text-[7px] truncate">Office No. 10, Ramrajya 1, College Road, Nashik</p>
                        </div>

                        <div className="text-center my-auto py-1">
                          <p className="font-black text-[11px] sm:text-xs text-slate-950 uppercase tracking-wide">
                            {tmpl.title}
                          </p>
                          <p className="text-[7.5px] text-slate-600 mt-0.5">
                            To, {tmpl.candidateName}
                          </p>
                        </div>

                        <div className="space-y-1 text-[7px] text-slate-600 border-t border-slate-200 pt-1 flex justify-between items-end">
                          <div>
                            <p className="font-bold text-slate-800">Yours sincerely,</p>
                            <p className="font-medium">Deepakkumar Shivaji Shinde &bull; Founder</p>
                          </div>
                          <span className="text-[7px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                            A4 Portrait
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Real Certificate Image Preview */
                      <>
                        <img
                          src={tmpl.image}
                          alt={tmpl.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors"></div>
                      </>
                    )}

                    <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-sm">
                      {isLetter ? 'OFFICIAL LETTER' : 'CERTIFICATE'}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-400/10 text-amber-300 border border-amber-400/20">
                      {tmpl.badge}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      {isLetter ? 'A4 Portrait' : 'A4 Landscape'}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors">
                    {tmpl.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {tmpl.subheading}
                  </p>
                </div>

                {/* Card Action */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Excel Batch & PDF Print Ready
                  </span>

                  <button
                    type="button"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-xs shadow-md group-hover:from-amber-300 group-hover:to-yellow-400 transition"
                  >
                    <span>Select & Customize</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-6xl w-full mx-auto text-center py-4 text-xs text-slate-500 border-t border-slate-800/80">
        Uttirna Services LLP &bull; CodeDrift &bull; Multi-Document Automation Engine
      </div>
    </div>
  );
}
