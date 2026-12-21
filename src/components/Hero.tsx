import React, { useState } from 'react';
import { QrCode, Copy, Check, Smartphone, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onOpenQrModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQrModal }) => {
  const [copied, setCopied] = useState(false);
  const portalUrl = 'https://roshdy-med-suite.vercel.app';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <section className="relative pt-10 sm:pt-14 pb-10 sm:pb-12 overflow-hidden border-b border-slate-200/80 bg-white">
      {/* Background ambient daylight lighting with pointer-events: none */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[260px] bg-gradient-to-b from-teal-50/70 via-sky-50/30 to-transparent blur-2xl pointer-events-none -z-10" 
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10">
          {/* Left Column: Headlines & Editorial Copy */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50/90 border border-teal-200/70 text-teal-800 text-xs font-semibold mb-4 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" aria-hidden="true" />
              <span>Production Biomedical Informatics Ecosystem</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Unified Medical AI & Clinical Research{' '}
              <span className="gradient-text block sm:inline">Umbrella Suite</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              A single production portal consolidating all specialized biomedical web applications — from deterministic PICO evidence retrieval, protocol design, and critical appraisal to systematic reviews and guideline calculators.
            </p>

            {/* Quick URL Pill with copy and mobile toggle */}
            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs">
              <span className="text-slate-500 font-medium">Production URL:</span>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-press inline-flex items-center gap-1.5 h-8 pl-3 pr-2.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-mono text-[11px] border border-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                title="Copy production URL"
              >
                <span>roshdy-med-suite.vercel.app</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                )}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Production URL copied to clipboard' : ''}
              </span>

              {/* Mobile trigger for QR Code */}
              {onOpenQrModal && (
                <button
                  type="button"
                  onClick={onOpenQrModal}
                  className="sm:hidden btn-press inline-flex items-center gap-1.5 h-8 pl-2.5 pr-3 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold hover:bg-teal-100 cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Mobile QR</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: QR Code Card at the right side above the grid (concentric 20px - 12px = 8px) */}
          <div className="hidden sm:flex flex-col items-center bg-slate-50/80 hover:bg-white border border-slate-200/90 rounded-[20px] p-3 shadow-sm hover:shadow-md transition-[background-color,box-shadow,border-color] duration-200 shrink-0 w-48 text-center group">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-2 pt-1">
              <Smartphone className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
              <span>Mobile QR Code</span>
            </div>

            <button
              type="button"
              onClick={onOpenQrModal}
              className="w-32 h-32 p-2 bg-white rounded-lg border border-slate-200 shadow-sm flex items-center justify-center cursor-pointer group-hover:border-teal-500/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              title="Expand QR code"
              aria-label="Expand QR code modal"
            >
              <img 
                src="/qr-code.png?v=2" 
                alt="QR code linking to roshdy-med-suite.vercel.app" 
                className="w-full h-full object-contain"
              />
            </button>

            <p className="mt-2 text-[10px] text-slate-500 font-medium">
              Scan with phone camera
            </p>
            <button
              type="button"
              onClick={onOpenQrModal}
              className="mt-0.5 mb-1 text-[10px] text-teal-700 hover:text-teal-800 font-semibold inline-flex items-center gap-0.5 cursor-pointer underline underline-offset-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-600 rounded px-1"
            >
              <span>Expand &amp; copy</span>
              <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
