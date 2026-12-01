import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { APPS_DATA } from '../data/apps';

interface FooterProps {
  onSelectApp: (id: string) => void;
  onNavigateHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectApp, onNavigateHome }) => {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 text-slate-600 text-sm py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10">
          {/* Brand & Vision */}
          <div className="sm:col-span-2">
            <div 
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onNavigateHome(); }}
              className="flex items-center gap-2.5 mb-3 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-lg p-0.5 w-fit" 
              onClick={onNavigateHome}
              aria-label="AIMed Suite homepage"
            >
              <img
                src="/icons/ai4med.png?v=2"
                alt=""
                className="w-8 h-8 rounded-lg object-cover shadow-xs img-hairline"
              />
              <span className="font-bold text-base text-slate-900">AIMed Suite</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed max-w-md mb-5" style={{ textWrap: 'pretty' }}>
              An evidence-grounded umbrella suite consolidating 12 medical AI web applications and research pipelines. Built with zero-hallucination deterministic integrity, Vancouver ICMJE referencing, and publication-ready formatting.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://dr-raouf.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Dr. Raouf Roshdy's portfolio (opens in a new tab)"
                className="cursor-pointer block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 transition-transform duration-150 active:scale-95"
                title="Dr. Raouf Roshdy"
              >
                <img
                  src="/dr-raouf.jpg"
                  alt="Dr. Raouf Roshdy"
                  className="w-10 h-10 rounded-full object-cover border-2 border-teal-600/40 shrink-0 shadow-xs hover:border-teal-600 transition-colors duration-150 img-hairline"
                />
              </a>
              <div>
                <a
                  href="https://dr-raouf.lovable.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-slate-900 hover:text-teal-700 transition-colors duration-150 cursor-pointer block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-600 rounded"
                  title="Dr. Raouf Roshdy"
                >
                  Dr. Raouf Roshdy
                </a>
                <div className="text-xs text-teal-700 font-semibold">Lead Investigator & Creator</div>
              </div>
            </div>
          </div>

          {/* Applications Column 1 */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Clinical & Synthesis Apps
            </h4>
            <ul className="space-y-2.5">
              {APPS_DATA.slice(0, 6).map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => onSelectApp(app.id)}
                    className="hover:text-teal-700 transition-colors duration-150 text-left flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-600 rounded px-1 -mx-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500" aria-hidden="true"></span>
                    <span className="font-medium text-slate-700 hover:text-slate-900">{app.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications Column 2 */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Specialized Tools
            </h4>
            <ul className="space-y-2.5">
              {APPS_DATA.slice(6).map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => onSelectApp(app.id)}
                    className="hover:text-teal-700 transition-colors duration-150 text-left flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-600 rounded px-1 -mx-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500" aria-hidden="true"></span>
                    <span className="font-medium text-slate-700 hover:text-slate-900">{app.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regulatory & Clinical Disclaimer */}
        <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3 mb-8">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-amber-900 leading-relaxed" style={{ textWrap: 'pretty' }}>
            <strong className="text-amber-950 font-bold">Clinical Decision Support & Research Disclaimer:</strong> The AIMed Suite is designed for medical research, literature synthesis, and healthcare professional decision support. It does not replace individualized clinical judgment, patient diagnosis, or direct medical consultation. Never input Protected Health Information (PHI/PII).
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} AIMed Biomedical Informatics • Dr. Raouf Roshdy. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Powered by React & TypeScript</span>
            <span aria-hidden="true">•</span>
            <span>Deployed on Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
