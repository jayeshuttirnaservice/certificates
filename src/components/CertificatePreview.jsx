import React from 'react';
import { Award, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export default function CertificatePreview({ certData, activeTheme }) {
  // Theme styling configurations
  const themeStyles = {
    gold: {
      outerBorder: 'border-amber-500/30',
      innerBorder: 'border-amber-400/60',
      cornerAccent: 'text-amber-500',
      titleGrad: 'from-amber-700 via-yellow-600 to-amber-800',
      badgeBg: 'bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600',
      badgeText: 'text-slate-950',
      sealShadow: 'shadow-amber-500/20',
      accentText: 'text-amber-600',
      bgPattern: 'bg-[radial-gradient(#f59e0b_0.75px,transparent_0.75px)]',
      ribbonColor: 'bg-amber-600',
    },
    emerald: {
      outerBorder: 'border-emerald-500/30',
      innerBorder: 'border-emerald-400/60',
      cornerAccent: 'text-emerald-500',
      titleGrad: 'from-emerald-800 via-teal-700 to-emerald-900',
      badgeBg: 'bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600',
      badgeText: 'text-white',
      sealShadow: 'shadow-emerald-500/20',
      accentText: 'text-emerald-600',
      bgPattern: 'bg-[radial-gradient(#10b981_0.75px,transparent_0.75px)]',
      ribbonColor: 'bg-emerald-700',
    },
    sapphire: {
      outerBorder: 'border-blue-500/30',
      innerBorder: 'border-blue-400/60',
      cornerAccent: 'text-blue-500',
      titleGrad: 'from-blue-900 via-indigo-700 to-blue-950',
      badgeBg: 'bg-gradient-to-br from-blue-500 via-indigo-600 to-blue-700',
      badgeText: 'text-white',
      sealShadow: 'shadow-blue-500/20',
      accentText: 'text-blue-600',
      bgPattern: 'bg-[radial-gradient(#3b82f6_0.75px,transparent_0.75px)]',
      ribbonColor: 'bg-blue-700',
    },
    rose: {
      outerBorder: 'border-rose-500/30',
      innerBorder: 'border-rose-400/60',
      cornerAccent: 'text-rose-500',
      titleGrad: 'from-rose-800 via-pink-700 to-rose-900',
      badgeBg: 'bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600',
      badgeText: 'text-white',
      sealShadow: 'shadow-rose-500/20',
      accentText: 'text-rose-600',
      bgPattern: 'bg-[radial-gradient(#f43f5e_0.75px,transparent_0.75px)]',
      ribbonColor: 'bg-rose-700',
    }
  };

  const currentTheme = themeStyles[activeTheme] || themeStyles.gold;

  return (
    <div className="w-full flex justify-center items-center p-2 sm:p-4 print:p-0">
      {/* Certificate Sheet */}
      <div 
        id="certificate-render-target"
        className={`relative w-full max-w-4xl aspect-[1.414/1] bg-[#fdfbf7] text-slate-900 rounded-lg p-6 sm:p-10 shadow-2xl transition-all duration-300 print:shadow-none print:w-full print:rounded-none overflow-hidden flex flex-col justify-between border-8 ${currentTheme.outerBorder}`}
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)'
        }}
      >
        {/* Subtle Background Pattern */}
        <div className={`absolute inset-0 opacity-15 pointer-events-none ${currentTheme.bgPattern} [background-size:16px_16px]`}></div>

        {/* Vintage Corner Ornaments */}
        <div className="absolute top-2 left-2 w-12 h-12 border-t-2 border-l-2 border-amber-600 pointer-events-none opacity-80"></div>
        <div className="absolute top-2 right-2 w-12 h-12 border-t-2 border-r-2 border-amber-600 pointer-events-none opacity-80"></div>
        <div className="absolute bottom-2 left-2 w-12 h-12 border-b-2 border-l-2 border-amber-600 pointer-events-none opacity-80"></div>
        <div className="absolute bottom-2 right-2 w-12 h-12 border-b-2 border-r-2 border-amber-600 pointer-events-none opacity-80"></div>

        {/* Inner Border Frame */}
        <div className={`absolute inset-3 border-2 ${currentTheme.innerBorder} rounded pointer-events-none`}></div>
        <div className="absolute inset-5 border border-amber-600/20 rounded pointer-events-none"></div>

        {/* Certificate Content */}
        <div className="relative z-10 flex flex-col items-center justify-between h-full py-2">
          {/* Header & Logo / Organization */}
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Sparkles className={`w-5 h-5 ${currentTheme.cornerAccent}`} />
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-slate-600">
                {certData.organizationName || 'Official Certification Authority'}
              </span>
              <Sparkles className={`w-5 h-5 ${currentTheme.cornerAccent}`} />
            </div>

            <h1 
              className={`text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-widest bg-gradient-to-r ${currentTheme.titleGrad} bg-clip-text text-transparent`}
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              {certData.certificateTitle || 'Certificate of Achievement'}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-widest pt-1">
              This certificate is proudly presented to
            </p>
          </div>

          {/* Recipient Section */}
          <div className="text-center w-full px-6 my-auto py-2">
            <div className="relative inline-block my-2">
              <h2 
                className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 px-8 py-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {certData.recipientName || 'Recipient Name'}
              </h2>
              <div className={`h-0.5 w-full bg-gradient-to-r from-transparent via-amber-600 to-transparent mt-1`}></div>
            </div>

            <p className="text-xs sm:text-sm md:text-base text-slate-700 max-w-xl mx-auto leading-relaxed mt-2 font-normal">
              {certData.reason || 'For demonstrating outstanding dedication, mastery of skills, and successful completion of all required courses and practical assessments with highest distinction.'}
            </p>
          </div>

          {/* Bottom Row: Signatures, Seal, Verification */}
          <div className="w-full grid grid-cols-3 items-end pt-4 border-t border-slate-200/60 mt-auto">
            {/* Left: Issue Date & ID */}
            <div className="text-left space-y-1">
              <p className="text-xs uppercase tracking-wider text-slate-500 font-medium">Issue Date</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-800">{certData.issueDate || 'October 05, 2026'}</p>
              <div className="pt-2">
                <span className="text-[10px] tracking-wider text-slate-400 block font-mono">
                  ID: {certData.certificateId || 'CERT-2026-98421'}
                </span>
              </div>
            </div>

            {/* Center: Official Seal */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative group">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full ${currentTheme.badgeBg} ${currentTheme.sealShadow} shadow-lg flex flex-col items-center justify-center border-4 border-amber-200/80 p-2 text-center`}>
                  <Award className={`w-7 h-7 sm:w-8 sm:h-8 ${currentTheme.badgeText}`} />
                  <span className={`text-[8px] sm:text-[9px] font-black uppercase tracking-tighter ${currentTheme.badgeText} mt-0.5`}>
                    Verified
                  </span>
                </div>
                {/* Ribbons */}
                <div className="flex justify-center -mt-1 space-x-1">
                  <div className={`w-2.5 h-4 ${currentTheme.ribbonColor} rotate-12 rounded-b`}></div>
                  <div className={`w-2.5 h-4 ${currentTheme.ribbonColor} -rotate-12 rounded-b`}></div>
                </div>
              </div>
            </div>

            {/* Right: Signature */}
            <div className="text-right space-y-1 flex flex-col items-end">
              <div 
                className="text-2xl sm:text-3xl text-slate-800 select-none font-normal pr-2"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                {certData.signerName || 'Dr. Arthur Vance'}
              </div>
              <div className="w-36 sm:w-44 border-b border-slate-400 pb-0.5"></div>
              <p className="text-xs sm:text-sm font-semibold text-slate-800">
                {certData.signerName || 'Dr. Arthur Vance'}
              </p>
              <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider">
                {certData.signerTitle || 'Director & Head of Program'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
