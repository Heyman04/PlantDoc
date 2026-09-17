import React from 'react';
import { CareProtocol } from '../types';

interface CareGuideModalProps {
  protocol: CareProtocol | null;
  onClose: () => void;
}

export const CareGuideModal: React.FC<CareGuideModalProps> = ({ protocol, onClose }) => {
  if (!protocol) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#f1fcf3] dark:bg-[#141e18] rounded-3xl shadow-2xl border border-[#10b981]/40 overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#bbcabf]/30 bg-[#e5f1e7] dark:bg-[#29332c]">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{protocol.emoji}</span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#141e18] dark:text-[#e8f4ea]">
                  {protocol.title} Protocol
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3]">
                  {protocol.heroBadge}
                </span>
              </div>
              <p className="text-xs text-[#486555] dark:text-[#afceba]">Botanist Care Masterclass</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 flex items-center justify-center text-[#3c4a42] dark:text-[#dae5dc] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Overview */}
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-white/5 border border-[#bbcabf]/40">
            <p className="text-sm text-[#3c4a42] dark:text-[#dae5dc] leading-relaxed">
              {protocol.overview}
            </p>
          </div>

          {/* Step-by-Step Instructions */}
          <div>
            <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider mb-3">
              Actionable Directives
            </h4>
            <div className="space-y-3">
              {protocol.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white dark:bg-[#1a261e] border border-[#bbcabf]/40 shadow-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#141e18] dark:text-[#e8f4ea] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] flex items-center justify-center text-xs font-bold">
                        {idx + 1}
                      </span>
                      {step.title}
                    </span>
                    <span className="text-[11px] font-mono text-[#006c49] dark:text-[#4edea3] font-medium bg-[#10b981]/10 px-2 py-0.5 rounded-full">
                      {step.frequency}
                    </span>
                  </div>
                  <p className="text-xs text-[#486555] dark:text-[#dae5dc] leading-relaxed pl-7">
                    {step.instruction}
                  </p>
                  {step.caution && (
                    <div className="ml-7 mt-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 text-[11px] flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-amber-600">warning</span>
                      <span>{step.caution}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Specifications Grid */}
          <div>
            <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider mb-3">
              Horticultural Specifications
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {protocol.specifications.map((spec, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/30 text-center"
                >
                  <p className="text-[10px] text-[#486555] uppercase font-bold">{spec.label}</p>
                  <p className="text-xs font-bold text-[#006c49] dark:text-[#4edea3] mt-1">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Equipment */}
          <div>
            <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider mb-2">
              Recommended Equipment
            </h4>
            <ul className="flex flex-wrap gap-2">
              {protocol.recommendedTools.map((tool, i) => (
                <li
                  key={i}
                  className="px-3 py-1.5 rounded-full bg-white dark:bg-white/10 border border-[#bbcabf]/40 text-xs text-[#3c4a42] dark:text-[#dae5dc] flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm text-[#10b981]">build</span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#bbcabf]/30 bg-[#e5f1e7]/60 dark:bg-[#29332c]/60 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#006c49] text-white text-xs font-bold hover:bg-[#006c49]/90 transition-all cursor-pointer"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
