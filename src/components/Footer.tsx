import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#29332c] text-[#e8f4ea] border-t border-[#6c7a71]/30 pb-20 md:pb-6" id="footer">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-8 max-w-7xl mx-auto py-10 gap-6">
        {/* Brand & Mission Note */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 max-w-sm">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-[#6ffbbe] text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              psychiatry
            </span>
            <span className="text-xl font-bold text-[#4edea3] font-['Plus_Jakarta_Sans']">
              PlantDoc AI
            </span>
          </div>
          <p className="text-[#dae5dc] text-xs leading-relaxed">
            Precision neural algorithms and holistic agronomic guidance for commercial growers, research labs, and dedicated home botanists.
          </p>
        </div>

        {/* Links from JSON */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[#dae5dc] text-xs font-medium">
          <a className="hover:text-[#4edea3] transition-colors duration-200 hover:underline" href="#technology">
            Spectral Engine
          </a>
          <a className="hover:text-[#4edea3] transition-colors duration-200 hover:underline" href="#how-it-works">
            Clinical Methodology
          </a>
          <a className="hover:text-[#4edea3] transition-colors duration-200 hover:underline" href="#detection">
            Diagnostic API
          </a>
          <a className="hover:text-[#4edea3] transition-colors duration-200 hover:underline" href="#plant-care">
            Care Protocols
          </a>
          <a className="hover:text-[#4edea3] transition-colors duration-200 hover:underline" href="#learning">
            Knowledge Base
          </a>
        </div>

        {/* Social and Professional Links */}
        <div className="flex items-center gap-3">
          <a
            aria-label="GitHub Repository"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#dae5dc] hover:text-[#6ffbbe] hover:bg-white/20 transition-all"
            href="https://github.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
          <a
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#dae5dc] hover:text-[#6ffbbe] hover:bg-white/20 transition-all"
            href="https://linkedin.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-[#6c7a71]/20 py-4 text-center text-[#dae5dc] text-[11px]">
        <p>© 2026 PlantDoc AI. Built with precision computer vision and intelligent botanical agronomy.</p>
      </div>
    </footer>
  );
};
