import React from 'react';
import { LearningArticle } from '../types';

interface ArticleModalProps {
  article: LearningArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#f1fcf3] dark:bg-[#141e18] rounded-3xl shadow-2xl border border-[#10b981]/40 overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#bbcabf]/30 bg-[#e5f1e7] dark:bg-[#29332c]">
          <div className="flex items-center gap-3">
            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${article.badgeBg} ${article.badgeText}`}>
              {article.category}
            </span>
            <span className="text-xs text-[#486555] dark:text-[#afceba] flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">schedule</span>
              {article.readTime}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 flex items-center justify-center text-[#3c4a42] dark:text-[#dae5dc] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#141e18] dark:text-[#e8f4ea] leading-tight">
            {article.title}
          </h2>

          <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 font-medium text-sm text-[#006c49] dark:text-[#4edea3] leading-relaxed">
            {article.excerpt}
          </div>

          <div className="space-y-4 text-sm text-[#3c4a42] dark:text-[#dae5dc] leading-relaxed">
            {article.fullBody.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="p-4 rounded-2xl bg-[#c7e7d3]/40 dark:bg-[#00422b]/30 border border-[#10b981]/30 space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#006c49] dark:text-[#4edea3] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">checklist</span>
              <span>Key Biological Takeaways</span>
            </h4>
            <ul className="space-y-1.5 pl-1">
              {article.keyTakeaways.map((takeaway, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#141e18] dark:text-[#e8f4ea]">
                  <span className="material-symbols-outlined text-[#10b981] text-sm mt-0.5">check</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actionable Tips */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#1a261e] border border-[#bbcabf]/40 space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#006c49] dark:text-[#4edea3] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">tips_and_updates</span>
              <span>Pro Garden Practice</span>
            </h4>
            <ul className="space-y-1.5 pl-1">
              {article.actionableTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#486555] dark:text-[#afceba]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] mt-1.5 shrink-0" />
                  <span>{tip}</span>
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
            Finished Reading
          </button>
        </div>
      </div>
    </div>
  );
};
