import React from 'react';

interface MobileBottomNavProps {
  activeTab: 'scan' | 'garden' | 'treatments' | 'analytics';
  onSelectTab: (tab: 'scan' | 'garden' | 'treatments' | 'analytics') => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <nav className="md:hidden bg-[#ffffff]/90 dark:bg-[#29332c]/90 backdrop-blur-lg border-t border-[#bbcabf]/40 shadow-lg docked full-width bottom-0 fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-3 py-1.5">
      {/* Tab 1: Scan AI */}
      <button
        type="button"
        onClick={() => onSelectTab('scan')}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${
          activeTab === 'scan'
            ? 'bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] font-semibold'
            : 'text-[#3c4a42] dark:text-[#dae5dc] hover:text-[#006c49]'
        }`}
      >
        <span
          className="material-symbols-outlined text-xl"
          style={{ fontVariationSettings: activeTab === 'scan' ? "'FILL' 1" : "'FILL' 0" }}
        >
          center_focus_strong
        </span>
        <span className="text-[11px] mt-0.5">Scan AI</span>
      </button>

      {/* Tab 2: My Garden */}
      <button
        type="button"
        onClick={() => onSelectTab('garden')}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${
          activeTab === 'garden'
            ? 'bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] font-semibold'
            : 'text-[#3c4a42] dark:text-[#dae5dc] hover:text-[#006c49]'
        }`}
      >
        <span
          className="material-symbols-outlined text-xl"
          style={{ fontVariationSettings: activeTab === 'garden' ? "'FILL' 1" : "'FILL' 0" }}
        >
          potted_plant
        </span>
        <span className="text-[11px] mt-0.5">Plant Care</span>
      </button>

      {/* Tab 3: Treatments */}
      <button
        type="button"
        onClick={() => onSelectTab('treatments')}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${
          activeTab === 'treatments'
            ? 'bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] font-semibold'
            : 'text-[#3c4a42] dark:text-[#dae5dc] hover:text-[#006c49]'
        }`}
      >
        <span
          className="material-symbols-outlined text-xl"
          style={{ fontVariationSettings: activeTab === 'treatments' ? "'FILL' 1" : "'FILL' 0" }}
        >
          healing
        </span>
        <span className="text-[11px] mt-0.5">Workflow</span>
      </button>

      {/* Tab 4: Analytics */}
      <button
        type="button"
        onClick={() => onSelectTab('analytics')}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${
          activeTab === 'analytics'
            ? 'bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] font-semibold'
            : 'text-[#3c4a42] dark:text-[#dae5dc] hover:text-[#006c49]'
        }`}
      >
        <span
          className="material-symbols-outlined text-xl"
          style={{ fontVariationSettings: activeTab === 'analytics' ? "'FILL' 1" : "'FILL' 0" }}
        >
          monitoring
        </span>
        <span className="text-[11px] mt-0.5">Spectral</span>
      </button>
    </nav>
  );
};
