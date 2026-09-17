import React, { useState } from 'react';

interface NavbarProps {
  onStartDetection: () => void;
  onOpenCare: (protocolId?: 'care' | 'watering' | 'soil' | 'prevention') => void;
  onOpenAgronomist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onStartDetection,
  onOpenCare,
  onOpenAgronomist,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => setDrawerOpen((prev) => !prev);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className="bg-[#f1fcf3]/85 dark:bg-[#29332c]/85 backdrop-blur-md text-[#006c49] dark:text-[#4edea3] docked full-width top-0 sticky z-50 shadow-xs border-b border-[#bbcabf]/30 transition-all duration-300">
        <div className="flex justify-between items-center w-full px-4 md:px-8 max-w-7xl mx-auto h-16">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-[#10b981]/20 flex items-center justify-center border border-[#10b981]/40 group-hover:scale-105 transition-transform duration-200">
              <span
                className="material-symbols-outlined text-[#006c49] text-2xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                psychiatry
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold text-[#006c49] dark:text-[#4edea3] tracking-tight flex items-center gap-1 font-['Plus_Jakarta_Sans']">
                PlantDoc{' '}
                <span className="text-[#00422b] font-black text-xs px-1.5 py-0.5 rounded-full bg-[#10b981]/25 border border-[#10b981]/40 tracking-wider">
                  AI
                </span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#486555] dark:text-[#afceba] -mt-1 hidden sm:block">
                Precision Diagnostics
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a
              href="#how-it-works"
              className="text-[#3c4a42] hover:text-[#006c49] dark:text-[#dae5dc] dark:hover:text-[#4edea3] transition-colors duration-200"
            >
              How It Works
            </a>
            <a
              href="#detection"
              className="text-[#3c4a42] hover:text-[#006c49] dark:text-[#dae5dc] dark:hover:text-[#4edea3] transition-colors duration-200"
            >
              AI Detection
            </a>
            <a
              href="#plant-care"
              className="text-[#3c4a42] hover:text-[#006c49] dark:text-[#dae5dc] dark:hover:text-[#4edea3] transition-colors duration-200"
            >
              Plant Care
            </a>
            <a
              href="#technology"
              className="text-[#3c4a42] hover:text-[#006c49] dark:text-[#dae5dc] dark:hover:text-[#4edea3] transition-colors duration-200"
            >
              Spectral Engine
            </a>
            <a
              href="#learning"
              className="text-[#3c4a42] hover:text-[#006c49] dark:text-[#dae5dc] dark:hover:text-[#4edea3] transition-colors duration-200"
            >
              Library
            </a>
          </nav>

          {/* Trailing Action Cluster */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onStartDetection}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#006c49] to-[#10b981] text-white font-medium text-sm shadow-md hover:shadow-lg hover:shadow-[#10b981]/30 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">document_scanner</span>
              <span>Start Detection</span>
            </button>

            {/* Mobile Drawer Toggle Button */}
            <button
              type="button"
              aria-label="Open Navigation Menu"
              onClick={toggleDrawer}
              className="md:hidden p-2 rounded-lg text-[#006c49] hover:bg-[#e5f1e7] active:scale-90 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div
          onClick={closeDrawer}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 transition-opacity duration-300"
        />
      )}

      {/* Mobile Drawer Panel */}
      <aside
        className={`fixed inset-y-0 left-0 w-80 max-w-[85vw] z-50 rounded-r-2xl bg-[#f1fcf3]/95 dark:bg-[#29332c]/95 backdrop-blur-xl border-r border-[#bbcabf]/50 shadow-2xl transition-transform duration-300 flex flex-col justify-between p-4 ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#bbcabf]/40">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[#006c49] text-2xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                psychiatry
              </span>
              <span className="text-base font-bold text-[#006c49] dark:text-[#4edea3]">
                PlantDoc Precision Hub
              </span>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              className="p-1 rounded-lg text-[#486555] hover:bg-[#e5f1e7]"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Drawer Nav Items */}
          <nav className="mt-6 flex flex-col gap-2">
            <a
              href="#detection"
              onClick={() => {
                closeDrawer();
                onStartDetection();
              }}
              className="flex items-center gap-3 bg-[#c7e7d3] text-[#4c6959] font-medium text-sm rounded-xl px-4 py-3 active:scale-98 transition-transform"
            >
              <span className="material-symbols-outlined text-[#006c49]">document_scanner</span>
              <span>Diagnosis Scanner</span>
            </a>
            <a
              href="#learning"
              onClick={closeDrawer}
              className="flex items-center gap-3 text-[#3c4a42] hover:bg-[#e5f1e7] font-medium text-sm rounded-xl px-4 py-3 transition-colors"
            >
              <span className="material-symbols-outlined">local_florist</span>
              <span>Plant Health Library</span>
            </a>
            <a
              href="#plant-care"
              onClick={() => {
                closeDrawer();
                onOpenCare();
              }}
              className="flex items-center gap-3 text-[#3c4a42] hover:bg-[#e5f1e7] font-medium text-sm rounded-xl px-4 py-3 transition-colors"
            >
              <span className="material-symbols-outlined">water_drop</span>
              <span>Care Protocols</span>
            </a>
            <a
              href="#technology"
              onClick={closeDrawer}
              className="flex items-center gap-3 text-[#3c4a42] hover:bg-[#e5f1e7] font-medium text-sm rounded-xl px-4 py-3 transition-colors"
            >
              <span className="material-symbols-outlined">query_stats</span>
              <span>Telemetric Insights</span>
            </a>
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onOpenAgronomist();
              }}
              className="flex items-center gap-3 text-[#3c4a42] hover:bg-[#e5f1e7] font-medium text-sm rounded-xl px-4 py-3 transition-colors text-left w-full"
            >
              <span className="material-symbols-outlined text-[#006c49]">support_agent</span>
              <span>Agronomist AI Support</span>
            </button>
          </nav>
        </div>

        <div className="pt-4 border-t border-[#bbcabf]/40">
          <button
            type="button"
            onClick={() => {
              closeDrawer();
              onStartDetection();
            }}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#006c49] text-white font-medium text-sm shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">center_focus_strong</span>
            <span>Run Live Diagnosis</span>
          </button>
        </div>
      </aside>
    </>
  );
};
