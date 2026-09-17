import React, { useState } from 'react';
import { FIDDLE_LEAF_RGB_IMG, PATHOGEN_HEATMAP_IMG } from '../data/plantData';

interface SpectralDecompositionProps {
  onStartDetection: () => void;
}

export const SpectralDecomposition: React.FC<SpectralDecompositionProps> = ({ onStartDetection }) => {
  const [sliderPos, setSliderPos] = useState<number>(50); // 0 to 100
  const [activeFilter, setActiveFilter] = useState<'all' | 'thermal' | 'chlorophyll'>('all');
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-24 bg-[#ebf7ed]/60 dark:bg-[#141e18] border-t border-[#bbcabf]/40" id="technology">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text Info */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#006c49]/10 text-[#006c49] dark:text-[#4edea3] text-xs font-semibold w-max">
              <span className="material-symbols-outlined text-sm">neurology</span>
              <span>CELLULAR VISION ENGINE</span>
            </div>

            <h2 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl font-bold text-[#141e18] dark:text-[#e8f4ea] tracking-tight">
              Where Nature Meets Intelligence
            </h2>

            <p className="text-sm sm:text-base text-[#486555] dark:text-[#dae5dc] leading-relaxed">
              PlantDoc AI combines computer vision and intelligent analysis to turn a simple plant image into useful plant-health insights.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#006c49]/10 text-[#006c49] dark:text-[#4edea3] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-lg">filter_vintage</span>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#141e18] dark:text-[#e8f4ea]">
                    Multi-Spectrum Leaf Analysis
                  </h4>
                  <p className="text-xs sm:text-sm text-[#486555] dark:text-[#afceba]">
                    Isolates pigment variation along leaf margins to catch infections before visible rot.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-lg">biotech</span>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#141e18] dark:text-[#e8f4ea]">
                    Cellular Scanning Metrics
                  </h4>
                  <p className="text-xs sm:text-sm text-[#486555] dark:text-[#afceba]">
                    Evaluates stomatal conductance and cuticle thickness indicators from standard camera sensors.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onStartDetection}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#006c49] text-white text-sm font-semibold hover:bg-[#006c49]/90 active:scale-95 transition-all cursor-pointer shadow-md"
              >
                <span>Explore PlantDoc AI</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Interactive Visual Preview Graphic */}
          <div className="lg:col-span-7">
            <div className="glass-light dark:bg-[#1a261e]/90 rounded-3xl p-4 sm:p-6 border border-[#bbcabf]/80 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#bbcabf]/40">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#006c49] dark:text-[#4edea3]">grain</span>
                  <span className="font-semibold text-sm text-[#141e18] dark:text-[#e8f4ea]">
                    Spectral Foliage Decomposition
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] text-xs font-mono font-bold">
                    V-MODEL 2.8
                  </span>
                </div>
              </div>

              {/* Visual Split Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Specimen Normal View */}
                <div className="rounded-xl overflow-hidden border border-[#bbcabf]/50 relative group">
                  <img
                    className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                    alt="Fiddle Leaf Fig leaf RGB"
                    src={FIDDLE_LEAF_RGB_IMG}
                  />
                  <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md glass-light text-[10px] font-bold text-[#141e18] shadow-xs">
                    VISIBLE SPECTRUM (RGB)
                  </div>
                </div>

                {/* Specimen Pathogen Heatmap View */}
                <div className="rounded-xl overflow-hidden border border-[#10b981]/60 relative bg-gradient-to-tr from-[#29332c] via-[#006c49] to-[#10b981] group">
                  <img
                    className="w-full h-52 object-cover mix-blend-screen opacity-90 transition-transform duration-300 group-hover:scale-105"
                    alt="Pathogen Heatmap visualization"
                    src={PATHOGEN_HEATMAP_IMG}
                  />
                  <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md glass-dark text-[10px] font-mono font-bold text-[#4edea3] border border-[#10b981]/40">
                    PATHOGEN HEATMAP
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-red-600 text-white text-[9px] font-bold uppercase tracking-wider shadow-xs">
                    Anomalies: 2
                  </div>
                </div>
              </div>

              {/* Interactive Split Slider Toggle */}
              <div className="mt-4 p-3 rounded-xl bg-white/70 dark:bg-white/5 border border-[#bbcabf]/40 flex items-center justify-between text-xs">
                <span className="text-[#486555] dark:text-[#dae5dc] font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#10b981] text-base">tune</span>
                  Spectral Density Mode:
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      activeFilter === 'all'
                        ? 'bg-[#006c49] text-white'
                        : 'bg-black/5 dark:bg-white/10 text-[#3c4a42] dark:text-[#dae5dc]'
                    }`}
                  >
                    Dual View
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('thermal')}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      activeFilter === 'thermal'
                        ? 'bg-[#006c49] text-white'
                        : 'bg-black/5 dark:bg-white/10 text-[#3c4a42] dark:text-[#dae5dc]'
                    }`}
                  >
                    NIR Thermal
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('chlorophyll')}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      activeFilter === 'chlorophyll'
                        ? 'bg-[#006c49] text-white'
                        : 'bg-black/5 dark:bg-white/10 text-[#3c4a42] dark:text-[#dae5dc]'
                    }`}
                  >
                    Chlorophyll Map
                  </button>
                </div>
              </div>

              {/* Cellular Metrics Sub-bar */}
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div
                  onClick={() => setSelectedMetric('Turgor Pressure')}
                  className="p-3 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/40 cursor-pointer hover:border-[#10b981] transition-all"
                >
                  <p className="text-[10px] uppercase font-bold text-[#486555] dark:text-[#afceba]">
                    Turgor Pressure
                  </p>
                  <p className="font-['Plus_Jakarta_Sans'] text-sm text-[#006c49] dark:text-[#4edea3] font-bold mt-0.5">
                    98.2% Optimal
                  </p>
                </div>

                <div
                  onClick={() => setSelectedMetric('Necrosis Risk')}
                  className="p-3 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/40 cursor-pointer hover:border-[#10b981] transition-all"
                >
                  <p className="text-[10px] uppercase font-bold text-[#486555] dark:text-[#afceba]">
                    Necrosis Risk
                  </p>
                  <p className="font-['Plus_Jakarta_Sans'] text-sm text-[#141e18] dark:text-[#e8f4ea] font-bold mt-0.5">
                    &lt; 1.4%
                  </p>
                </div>

                <div
                  onClick={() => setSelectedMetric('Pathogen Strain')}
                  className="p-3 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/40 cursor-pointer hover:border-[#10b981] transition-all"
                >
                  <p className="text-[10px] uppercase font-bold text-[#486555] dark:text-[#afceba]">
                    Pathogen Strain
                  </p>
                  <p className="font-['Plus_Jakarta_Sans'] text-sm text-[#006d36] dark:text-[#6dfe9c] font-bold mt-0.5">
                    Alternaria
                  </p>
                </div>
              </div>

              {selectedMetric && (
                <div className="mt-3 p-2.5 rounded-lg bg-[#c7e7d3]/40 border border-[#10b981]/40 text-xs text-[#00422b] flex items-center justify-between">
                  <span>
                    <strong>{selectedMetric}:</strong> Calibrated via multispectral photometric reflection index.
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMetric(null)}
                    className="text-xs font-bold underline cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
