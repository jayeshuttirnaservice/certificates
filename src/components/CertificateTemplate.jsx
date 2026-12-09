import React from 'react';
import { Award, Sparkles, ShieldCheck } from 'lucide-react';
import codedriftLogo from '../assets/codedrift.png';
import uttirnaLogo from '../assets/uttirna.png';

export default function CertificateTemplate({
  data,
  theme = 'gold',
  elementId = 'certificate-sheet',
  isPrintPreview = false
}) {
  const themeStyles = {
    gold: {
      outerBorder: 'border-amber-600/40',
      innerBorder: 'border-amber-500/70',
      accentColor: 'text-amber-600',
      titleGrad: 'from-amber-700 via-yellow-600 to-amber-800',
      badgeBg: 'bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600',
      badgeBorder: 'border-amber-200/90',
      sealRibbon: 'bg-amber-600',
      lineGrad: 'from-transparent via-amber-600 to-transparent',
      cornerColor: 'border-amber-600'
    },
    emerald: {
      outerBorder: 'border-emerald-600/40',
      innerBorder: 'border-emerald-500/70',
      accentColor: 'text-emerald-600',
      titleGrad: 'from-emerald-800 via-teal-700 to-emerald-900',
      badgeBg: 'bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600',
      badgeBorder: 'border-emerald-200/90',
      sealRibbon: 'bg-emerald-700',
      lineGrad: 'from-transparent via-emerald-600 to-transparent',
      cornerColor: 'border-emerald-600'
    },
    sapphire: {
      outerBorder: 'border-blue-600/40',
      innerBorder: 'border-blue-500/70',
      accentColor: 'text-blue-600',
      titleGrad: 'from-blue-900 via-indigo-700 to-blue-950',
      badgeBg: 'bg-gradient-to-br from-blue-500 via-indigo-600 to-blue-700',
      badgeBorder: 'border-blue-200/90',
      sealRibbon: 'bg-blue-700',
      lineGrad: 'from-transparent via-blue-600 to-transparent',
      cornerColor: 'border-blue-600'
    },
    rose: {
      outerBorder: 'border-rose-600/40',
      innerBorder: 'border-rose-500/70',
      accentColor: 'text-rose-600',
      titleGrad: 'from-rose-800 via-pink-700 to-rose-900',
      badgeBg: 'bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600',
      badgeBorder: 'border-rose-200/90',
      sealRibbon: 'bg-rose-700',
      lineGrad: 'from-transparent via-rose-600 to-transparent',
      cornerColor: 'border-rose-600'
    }
  };

  const currentTheme = themeStyles[theme] || themeStyles.gold;

  return (
    <div
      id={elementId}
      className={`relative w-full aspect-[1.414/1] bg-[#fffefc] text-slate-900 rounded-lg p-5 sm:p-9 md:p-11 shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between border-[10px] ${currentTheme.outerBorder} ${
        isPrintPreview ? 'break-after-page mb-8 print:mb-0' : ''
      }`}
      style={{
        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.45)',
        backgroundColor: '#fffdfa'
      }}
    >
      {/* Delicate Guilloche Background Texture */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#1e293b 1px, transparent 1px)`,
          backgroundSize: '14px 14px'
        }}
      />

      {/* Decorative Guilloche Border Frame */}
      <div className={`absolute inset-3 border-2 ${currentTheme.innerBorder} rounded pointer-events-none`}></div>
      <div className="absolute inset-5 border border-slate-400/30 rounded pointer-events-none"></div>

      {/* Classical Corner Flourishes */}
      <div className={`absolute top-2 left-2 w-10 h-10 border-t-2 border-l-2 ${currentTheme.cornerColor} pointer-events-none`}></div>
      <div className={`absolute top-2 right-2 w-10 h-10 border-t-2 border-r-2 ${currentTheme.cornerColor} pointer-events-none`}></div>
      <div className={`absolute bottom-2 left-2 w-10 h-10 border-b-2 border-l-2 ${currentTheme.cornerColor} pointer-events-none`}></div>
      <div className={`absolute bottom-2 right-2 w-10 h-10 border-b-2 border-r-2 ${currentTheme.cornerColor} pointer-events-none`}></div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex flex-col justify-between h-full py-1">
        
        {/* Top Header: Partner Logos & Title */}
        <div className="w-full">
          <div className="flex items-center justify-between px-2 sm:px-4">
            {/* Left: CodeDrift Logo */}
            <div className="flex items-center">
              <img
                src={codedriftLogo}
                alt="CodeDrift Logo"
                className="h-9 sm:h-12 md:h-14 max-w-[120px] sm:max-w-[160px] object-contain drop-shadow-sm"
              />
            </div>

            {/* Center: Official Seal/Org Name */}
            <div className="text-center px-2">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Sparkles className={`w-3.5 h-3.5 ${currentTheme.accentColor}`} />
                <span className="text-[9px] sm:text-xs font-bold tracking-[0.25em] uppercase text-slate-600">
                  {data.organizationName || 'CodeDrift x Uttirna Official'}
                </span>
                <Sparkles className={`w-3.5 h-3.5 ${currentTheme.accentColor}`} />
              </div>
              <div className={`h-0.5 w-32 sm:w-48 mx-auto bg-gradient-to-r ${currentTheme.lineGrad}`}></div>
            </div>

            {/* Right: Uttirna Logo */}
            <div className="flex items-center justify-end">
              <img
                src={uttirnaLogo}
                alt="Uttirna Logo"
                className="h-9 sm:h-12 md:h-14 max-w-[120px] sm:max-w-[160px] object-contain drop-shadow-sm"
              />
            </div>
          </div>

          {/* Certificate Title */}
          <div className="text-center mt-3 sm:mt-5">
            <h1
              className={`text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-wider bg-gradient-to-r ${currentTheme.titleGrad} bg-clip-text text-transparent`}
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              {data.certificateTitle || 'Certificate of Excellence'}
            </h1>
            <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-slate-500 uppercase tracking-[0.2em] mt-1">
              This is to certify that
            </p>
          </div>
        </div>

        {/* Recipient Section */}
        <div className="text-center px-4 my-auto py-1 sm:py-2">
          <div className="inline-block relative">
            <h2
              className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 px-6 sm:px-12 py-1"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {data.recipientName || 'Recipient Name'}
            </h2>
            <div className={`h-0.5 w-full bg-gradient-to-r ${currentTheme.lineGrad} mt-1`}></div>
          </div>

          <p className="text-xs sm:text-sm md:text-[15px] text-slate-700 max-w-2xl mx-auto leading-relaxed mt-2 sm:mt-3 font-normal px-2">
            {data.reason ||
              'For outstanding performance, dedication, and successful demonstration of exceptional skill in the competitive software program organized jointly by CodeDrift and Uttirna.'}
          </p>
        </div>

        {/* Bottom Details, Signatures & Seal */}
        <div className="w-full grid grid-cols-3 items-end pt-3 sm:pt-4 border-t border-slate-300/80">
          
          {/* Signer 1 (Left) */}
          <div className="text-left space-y-0.5 sm:space-y-1">
            <div
              className="text-xl sm:text-2xl md:text-3xl text-slate-800 select-none pl-1"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              {data.signerName || 'Er. Rajesh K. Sharma'}
            </div>
            <div className="w-28 sm:w-40 border-b border-slate-500 pb-0.5"></div>
            <p className="text-[11px] sm:text-xs md:text-sm font-bold text-slate-800">
              {data.signerName || 'Er. Rajesh K. Sharma'}
            </p>
            <p className="text-[9px] sm:text-[11px] text-slate-600 font-medium">
              {data.signerTitle || 'Lead Convener, CodeDrift'}
            </p>
          </div>

          {/* Center Official Badge & ID */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="relative group mb-1">
              <div
                className={`w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full ${currentTheme.badgeBg} shadow-lg flex flex-col items-center justify-center border-4 ${currentTheme.badgeBorder} p-1 text-center`}
              >
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-slate-950" />
                <span className="text-[7px] sm:text-[8px] font-black uppercase tracking-tighter text-slate-950 mt-0.5">
                  Verified
                </span>
              </div>
              {/* Ribbon tails */}
              <div className="flex justify-center -mt-1 space-x-1">
                <div className={`w-2.5 h-3.5 sm:h-4 ${currentTheme.sealRibbon} rotate-12 rounded-b`}></div>
                <div className={`w-2.5 h-3.5 sm:h-4 ${currentTheme.sealRibbon} -rotate-12 rounded-b`}></div>
              </div>
            </div>

            <div className="text-[9px] sm:text-[10px] font-mono text-slate-600 mt-1">
              <span className="font-semibold text-slate-800">ID:</span> {data.certificateId || 'CD-UT-2026-001'}
            </div>
            <div className="text-[9px] sm:text-[10px] text-slate-600 font-medium">
              {data.issueDate || 'October 05, 2026'}
            </div>
          </div>

          {/* Signer 2 (Right) */}
          <div className="text-right space-y-0.5 sm:space-y-1 flex flex-col items-end">
            <div
              className="text-xl sm:text-2xl md:text-3xl text-slate-800 select-none pr-1"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              {data.signer2Name || 'Dr. Arthur Vance'}
            </div>
            <div className="w-28 sm:w-40 border-b border-slate-500 pb-0.5"></div>
            <p className="text-[11px] sm:text-xs md:text-sm font-bold text-slate-800">
              {data.signer2Name || 'Dr. Arthur Vance'}
            </p>
            <p className="text-[9px] sm:text-[11px] text-slate-600 font-medium">
              {data.signer2Title || 'Director of Academics, Uttirna'}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
