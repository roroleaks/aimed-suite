import React, { useState, useEffect } from 'react';
import { X, Copy, Check, ExternalLink, QrCode } from 'lucide-react';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  url?: string;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ 
  isOpen, 
  onClose,
  url = 'https://roshdy-med-suite.vercel.app'
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div 
        className="bg-white rounded-[20px] max-w-sm w-full p-6 shadow-xl border border-slate-200 daylight-card relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-700 border border-teal-200/50">
              <QrCode className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 id="qr-modal-title" className="text-sm font-bold text-slate-900">Mobile Suite Access</h3>
              <p className="text-[11px] text-slate-500">Scan with your smartphone camera</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR code modal"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* QR Code Container (concentric 16px outer / 12px pad -> 4px inner) */}
        <div className="my-5 flex flex-col items-center justify-center">
          <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center w-48 h-48">
            <img 
              src="/qr-code.png?v=2" 
              alt={`QR code linking to ${url}`} 
              className="w-full h-full object-contain rounded-[4px]"
            />
          </div>
          <span className="mt-3 text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Direct production URL
          </span>
          <span className="text-[11px] font-mono text-slate-500 mt-0.5 break-all text-center">
            {url}
          </span>
        </div>

        {/* Footer Actions: Asymmetric icon padding */}
        <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="btn-press flex-1 h-10 pl-3 pr-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700">Link copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                <span>Copy URL</span>
              </>
            )}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Link copied to clipboard' : ''}
          </span>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press flex-1 h-10 pl-3.5 pr-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            <span>Open portal</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
