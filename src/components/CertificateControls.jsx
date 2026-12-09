import React from 'react';
import { Printer, RefreshCw, Palette, FileText, User, Calendar, Award } from 'lucide-react';

export default function CertificateControls({
  certData,
  onChange,
  activeTheme,
  onThemeChange,
  onReset,
  onPrint
}) {
  const themes = [
    { id: 'gold', name: 'Imperial Gold', bgClass: 'from-amber-400 to-amber-600', ringColor: 'ring-amber-500' },
    { id: 'emerald', name: 'Emerald Prestige', bgClass: 'from-emerald-400 to-emerald-600', ringColor: 'ring-emerald-500' },
    { id: 'sapphire', name: 'Royal Sapphire', bgClass: 'from-blue-400 to-indigo-600', ringColor: 'ring-blue-500' },
    { id: 'rose', name: 'Rose Elegance', bgClass: 'from-rose-400 to-pink-600', ringColor: 'ring-rose-500' },
  ];

  const presets = [
    {
      title: 'Full Stack Web Development',
      recipient: 'Alexander Morgan',
      reason: 'For exceptional mastery in building scalable web applications, mastering React, Node.js, and modern full-stack architectures.',
      certTitle: 'Certificate of Excellence',
      org: 'Academy of Modern Software',
      signer: 'Prof. Helen Ross',
      titleSigner: 'Chief Technology Dean'
    },
    {
      title: 'Employee of the Quarter',
      recipient: 'Sophia Chen',
      reason: 'In recognition of outstanding dedication, exceptional leadership, and remarkable contributions to the product engineering division.',
      certTitle: 'Certificate of Appreciation',
      org: 'Nexus Global Corporation',
      signer: 'David Sterling',
      titleSigner: 'Chief Executive Officer'
    },
    {
      title: 'Cloud Architecture & DevOps',
      recipient: 'Marcus Reynolds',
      reason: 'Having completed the rigorous cloud architecture certification curriculum with highest honors and hands-on deployment validation.',
      certTitle: 'Certificate of Completion',
      org: 'Cloud Engineering Council',
      signer: 'Sarah Jenkins',
      titleSigner: 'VP of Infrastructure'
    }
  ];

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-800 p-5 lg:p-6 shadow-xl space-y-6 text-slate-200">
      {/* Action Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            Certificate Editor
          </h2>
          <p className="text-xs text-slate-400">Customize details and see live updates</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800 transition"
            title="Reset to default template"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={onPrint}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition shadow-lg shadow-amber-500/20 active:scale-95"
          >
            <Printer className="w-4 h-4" />
            Print / PDF
          </button>
        </div>
      </div>

      {/* Quick Preset Buttons */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          Quick Presets
        </label>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                onChange({
                  certificateTitle: preset.certTitle,
                  recipientName: preset.recipient,
                  reason: preset.reason,
                  organizationName: preset.org,
                  signerName: preset.signer,
                  signerTitle: preset.titleSigner
                });
              }}
              className="text-xs px-2.5 py-1.5 rounded-md bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-slate-300 hover:text-amber-300 transition"
            >
              {preset.title}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Selection */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
          <Palette className="w-3.5 h-3.5 text-amber-400" />
          Color Style Theme
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {themes.map((theme) => {
            const isSelected = activeTheme === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => onThemeChange(theme.id)}
                className={`flex items-center gap-2 p-2 rounded-xl border text-left text-xs transition ${
                  isSelected
                    ? 'border-amber-400 bg-amber-950/20 text-white font-medium ring-1 ring-amber-400/50'
                    : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${theme.bgClass}`}></span>
                <span className="truncate">{theme.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Organization Name */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Issuing Authority / Academy
          </label>
          <input
            type="text"
            value={certData.organizationName}
            onChange={(e) => onChange({ organizationName: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
            placeholder="e.g. National Institute of Technology"
          />
        </div>

        {/* Certificate Title */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Certificate Title
          </label>
          <input
            type="text"
            value={certData.certificateTitle}
            onChange={(e) => onChange({ certificateTitle: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
            placeholder="e.g. Certificate of Achievement"
          />
        </div>

        {/* Recipient Name */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Recipient Full Name
          </label>
          <input
            type="text"
            value={certData.recipientName}
            onChange={(e) => onChange({ recipientName: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
            placeholder="e.g. Eleanor Vance"
          />
        </div>

        {/* Achievement / Reason */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Achievement / Description
          </label>
          <textarea
            rows="3"
            value={certData.reason}
            onChange={(e) => onChange({ reason: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition resize-none"
            placeholder="Detailed description of honor, course, or accomplishment..."
          />
        </div>

        {/* Date and ID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Issue Date
            </label>
            <input
              type="text"
              value={certData.issueDate}
              onChange={(e) => onChange({ issueDate: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
              placeholder="e.g. October 05, 2026"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Certificate ID / Serial
            </label>
            <input
              type="text"
              value={certData.certificateId}
              onChange={(e) => onChange({ certificateId: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
              placeholder="e.g. CERT-2026-001"
            />
          </div>
        </div>

        {/* Signer Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Authorized Signer Name
            </label>
            <input
              type="text"
              value={certData.signerName}
              onChange={(e) => onChange({ signerName: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
              placeholder="e.g. Dr. Arthur Vance"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Signer Title
            </label>
            <input
              type="text"
              value={certData.signerTitle}
              onChange={(e) => onChange({ signerTitle: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
              placeholder="e.g. Program Director"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
