import React, { useState } from 'react';
import { Plant, CareProtocol, LearningArticle } from '../types';
import { Plant3DViewer } from './Plant3DViewer';

interface PlantDetailViewerProps {
  plant: Plant | null;
  onClose: () => void;
  onScanPlant: (plant: Plant) => void;
  onOpenCareProtocol?: (protocolId: CareProtocol['id']) => void;
  onOpenArticle?: (articleId: string) => void;
}

export const PlantDetailViewer: React.FC<PlantDetailViewerProps> = ({
  plant,
  onClose,
  onScanPlant,
  onOpenCareProtocol,
  onOpenArticle,
}) => {
  const [activeTab, setActiveTab] = useState<'care' | 'diseases' | 'pests' | 'guides'>('care');

  if (!plant) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#f8fcf9] dark:bg-[#141e18] rounded-3xl shadow-2xl border border-[#10b981]/40 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#bbcabf]/30 bg-[#e5f1e7] dark:bg-[#1f2c23]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#486555] dark:text-[#afceba]">
                Botanical Specimen Archive • {plant.category}
              </span>
              <span className="text-xs font-serif italic text-[#006c49] dark:text-[#4edea3]">
                {plant.scientificName}
              </span>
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

        {/* Scrollable Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Main Title & Taxonomy */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#10b981]/20 text-[#006c49] dark:text-[#4edea3] border border-[#10b981]/30">
                  {plant.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f1fcf3] dark:bg-[#202c23] text-[#3c4a42] dark:text-[#dae5dc] border border-[#bbcabf]/40">
                  Difficulty: {plant.difficulty}
                </span>
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl font-extrabold text-[#141e18] dark:text-[#f1fcf3] tracking-tight">
                {plant.name}
              </h2>
            </div>

            {/* Top Quick Scan CTA */}
            <button
              type="button"
              onClick={() => onScanPlant(plant)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#006c49] to-[#10b981] text-white text-xs font-semibold shadow-md hover:shadow-lg hover:shadow-[#10b981]/30 active:scale-95 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">document_scanner</span>
              <span>Scan This Plant for Disease</span>
            </button>
          </div>

          {/* LARGE INTERACTIVE 3D PLANT VIEWER */}
          <div className="relative rounded-2xl overflow-hidden border border-[#10b981]/30 shadow-lg">
            <Plant3DViewer
              modelPath={plant.model}
              plantType={plant.botanicalStyle.type}
              leafColor={plant.botanicalStyle.leafColor}
              accentColor={plant.botanicalStyle.accentColor}
              stemColor={plant.botanicalStyle.stemColor}
              height="h-72 sm:h-96"
              badgeLabel="3D VIRTUAL SPECIMEN • ORBIT ENABLED"
              showControls={true}
            />

            <div className="absolute bottom-3 left-3 bg-white/80 dark:bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/40 dark:border-white/10 text-[11px] text-[#141e18] dark:text-[#e8f4ea] flex items-center gap-2 pointer-events-none">
              <span className="material-symbols-outlined text-sm text-[#10b981]">3d_rotation</span>
              <span>Drag to rotate 360° • Pinch / Wheel to zoom</span>
            </div>
          </div>

          {/* Plant Overview */}
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-white/5 border border-[#bbcabf]/40">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#006c49] dark:text-[#4edea3] mb-1.5 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">psychiatry</span>
              <span>Botanical Overview</span>
            </h4>
            <p className="text-sm text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
              {plant.overview}
            </p>
          </div>

          {/* Plant Information Spec Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            <div className="p-3 rounded-xl bg-[#f1fcf3] dark:bg-[#1a231d] border border-[#bbcabf]/40 flex flex-col">
              <span className="text-base text-amber-500 mb-1">☀</span>
              <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                Sunlight
              </span>
              <span className="text-xs font-semibold text-[#141e18] dark:text-[#f1fcf3] mt-0.5">
                {plant.sunlight}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#f1fcf3] dark:bg-[#1a231d] border border-[#bbcabf]/40 flex flex-col">
              <span className="text-base text-sky-500 mb-1">💧</span>
              <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                Water
              </span>
              <span className="text-xs font-semibold text-[#141e18] dark:text-[#f1fcf3] mt-0.5">
                {plant.water}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#f1fcf3] dark:bg-[#1a231d] border border-[#bbcabf]/40 flex flex-col">
              <span className="text-base text-emerald-600 mb-1">🪴</span>
              <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                Substrate
              </span>
              <span className="text-xs font-semibold text-[#141e18] dark:text-[#f1fcf3] mt-0.5">
                {plant.soil}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#f1fcf3] dark:bg-[#1a231d] border border-[#bbcabf]/40 flex flex-col">
              <span className="text-base text-rose-500 mb-1">🌡</span>
              <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                Temperature
              </span>
              <span className="text-xs font-semibold text-[#141e18] dark:text-[#f1fcf3] mt-0.5">
                {plant.temperature}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#f1fcf3] dark:bg-[#1a231d] border border-[#bbcabf]/40 flex flex-col">
              <span className="text-base text-purple-500 mb-1">⏳</span>
              <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                Growth Period
              </span>
              <span className="text-xs font-semibold text-[#141e18] dark:text-[#f1fcf3] mt-0.5">
                {plant.growthPeriod}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#f1fcf3] dark:bg-[#1a231d] border border-[#bbcabf]/40 flex flex-col">
              <span className="text-base text-teal-500 mb-1">⚡</span>
              <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                Cultivation
              </span>
              <span className="text-xs font-semibold text-[#141e18] dark:text-[#f1fcf3] mt-0.5">
                {plant.difficulty}
              </span>
            </div>
          </div>

          {/* Detail Tabs */}
          <div className="border-b border-[#bbcabf]/40 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('care')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'care'
                  ? 'bg-[#006c49] text-white shadow-xs'
                  : 'text-[#486555] dark:text-[#afceba] hover:bg-[#e5f1e7] dark:hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-base">eco</span>
              <span>Comprehensive Care Guide</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('diseases')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'diseases'
                  ? 'bg-[#006c49] text-white shadow-xs'
                  : 'text-[#486555] dark:text-[#afceba] hover:bg-[#e5f1e7] dark:hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-base">coronavirus</span>
              <span>Common Pathogens & Diseases ({plant.commonDiseases.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pests')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'pests'
                  ? 'bg-[#006c49] text-white shadow-xs'
                  : 'text-[#486555] dark:text-[#afceba] hover:bg-[#e5f1e7] dark:hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-base">pest_control</span>
              <span>Pests & Biocontrol</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('guides')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'guides'
                  ? 'bg-[#006c49] text-white shadow-xs'
                  : 'text-[#486555] dark:text-[#afceba] hover:bg-[#e5f1e7] dark:hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-base">auto_stories</span>
              <span>Connected Learn Guides</span>
            </button>
          </div>

          {/* TAB 1: Care Guide */}
          {activeTab === 'care' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 space-y-1.5">
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">water_drop</span>
                  <span>Watering Protocol</span>
                </div>
                <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
                  {plant.careGuide.watering}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 space-y-1.5">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">wb_sunny</span>
                  <span>Sunlight Management</span>
                </div>
                <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
                  {plant.careGuide.sunlight}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">compost</span>
                  <span>Fertilization & Nutrition</span>
                </div>
                <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
                  {plant.careGuide.fertilization}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 space-y-1.5">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">content_cut</span>
                  <span>Pruning & Canopy Training</span>
                </div>
                <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
                  {plant.careGuide.pruning}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 space-y-1.5">
                <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">layers</span>
                  <span>Soil & Root Aeration</span>
                </div>
                <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
                  {plant.careGuide.soil}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 space-y-1.5">
                <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-bold text-xs uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">shield</span>
                  <span>Pest & Disease Prevention</span>
                </div>
                <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
                  {plant.careGuide.pestPrevention}
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: Common Diseases */}
          {activeTab === 'diseases' && (
            <div className="space-y-4">
              {plant.commonDiseases.map((disease, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#bbcabf]/30 pb-2">
                    <h4 className="font-bold text-sm text-[#141e18] dark:text-[#f1fcf3] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      {disease.name}
                    </h4>
                    <span className="text-[11px] font-mono text-red-600 dark:text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">
                      Pathology Alert
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-red-500/5 dark:bg-red-500/10 border border-red-500/20">
                      <span className="font-bold uppercase tracking-wider text-red-700 dark:text-red-300 block mb-1">
                        Observable Symptoms
                      </span>
                      <p className="text-[#3c4a42] dark:text-[#c4d6c9]">{disease.symptoms}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20">
                      <span className="font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 block mb-1">
                        Prophylactic Prevention
                      </span>
                      <p className="text-[#3c4a42] dark:text-[#c4d6c9]">{disease.prevention}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20">
                      <span className="font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block mb-1">
                        Remedial Treatment
                      </span>
                      <p className="text-[#3c4a42] dark:text-[#c4d6c9]">{disease.treatment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Common Pests */}
          {activeTab === 'pests' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40">
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#006c49] dark:text-[#4edea3] mb-3 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">bug_report</span>
                  <span>Common Susceptible Pests</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {plant.commonPests.map((pest, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-[#c7e7d3]/40 dark:bg-[#202c23] border border-[#10b981]/30 text-xs font-semibold text-[#141e18] dark:text-[#e8f4ea] flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm text-[#10b981]">
                        pest_control
                      </span>
                      {pest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#c7e7d3]/30 dark:bg-[#00422b]/20 border border-[#10b981]/30">
                <h5 className="font-bold text-xs text-[#006c49] dark:text-[#4edea3] uppercase tracking-wider mb-2">
                  Organic Integrated Pest Management (IPM)
                </h5>
                <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] leading-relaxed">
                  PlantDoc AI recommends monitoring foliage weekly with a 10x lens. Deploy beneficial
                  biological predators (like Chrysoperla carnea green lacewings or Phytoseiidae predatory
                  mites) before insect colonies reach exponential thresholds. Keep cold-pressed neem
                  emulsion (0.5% concentration) ready for early localized foliar spray.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: Related Learn Guides */}
          {activeTab === 'guides' && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-600 flex items-center justify-center font-bold text-lg">
                    💧
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[#141e18] dark:text-[#f1fcf3]">
                      Hydration & Turgor Protocols
                    </h5>
                    <p className="text-[11px] text-[#486555] dark:text-[#9db6a4]">
                      Explore watering intervals and root rot prevention for {plant.name}.
                    </p>
                  </div>
                </div>
                {onOpenCareProtocol && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCareProtocol(plant.relatedCareProtocolId);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#c7e7d3]/60 hover:bg-[#c7e7d3] text-[#006c49] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    View Protocol
                  </button>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center font-bold text-lg">
                    🌱
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[#141e18] dark:text-[#f1fcf3]">
                      Substrate & Nutrient Guide
                    </h5>
                    <p className="text-[11px] text-[#486555] dark:text-[#9db6a4]">
                      Microbial inoculants and soil pH balance for Solanaceous and Orchard crops.
                    </p>
                  </div>
                </div>
                {onOpenCareProtocol && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCareProtocol('soil');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#c7e7d3]/60 hover:bg-[#c7e7d3] text-[#006c49] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    View Protocol
                  </button>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/15 text-red-600 flex items-center justify-center font-bold text-lg">
                    🔬
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[#141e18] dark:text-[#f1fcf3]">
                      Pathology Article: Common Plant Diseases
                    </h5>
                    <p className="text-[11px] text-[#486555] dark:text-[#9db6a4]">
                      Detailed laboratory breakdown of fungal mycelium, bacterial spot, and early blight triage.
                    </p>
                  </div>
                </div>
                {onOpenArticle && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenArticle(plant.relatedArticleId);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#c7e7d3]/60 hover:bg-[#c7e7d3] text-[#006c49] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Read Article
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Sticky CTA Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-[#bbcabf]/30 bg-[#e5f1e7] dark:bg-[#1f2c23]">
          <div className="flex items-center gap-2 text-xs text-[#486555] dark:text-[#afceba]">
            <span className="material-symbols-outlined text-base text-[#10b981]">info</span>
            <span>Suspect an active disease on your {plant.name}? Run live computer vision inference.</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 text-[#3c4a42] dark:text-[#dae5dc] text-xs font-semibold transition-all cursor-pointer"
            >
              Close Specimen
            </button>
            <button
              type="button"
              onClick={() => onScanPlant(plant)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#006c49] hover:bg-[#005237] text-white text-xs font-semibold shadow-md hover:shadow-lg hover:shadow-[#10b981]/30 active:scale-95 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">document_scanner</span>
              <span>Scan This Plant</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
