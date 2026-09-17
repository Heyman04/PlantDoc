import React, { useEffect, useRef, useState } from 'react';
import { Plant } from '../types';
import { Plant3DViewer } from './Plant3DViewer';

interface Plant3DCardProps {
  plant: Plant;
  onExplore: (plant: Plant) => void;
  onQuickScan?: (plant: Plant) => void;
}

export const Plant3DCard: React.FC<Plant3DCardProps> = ({ plant, onExplore, onQuickScan }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Lazy loading using IntersectionObserver to optimize Three.js render loops
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categoryColorMap: Record<Plant['category'], { bg: string; text: string; border: string }> = {
    Vegetable: {
      bg: 'bg-emerald-500/15 dark:bg-emerald-500/25',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-500/30',
    },
    Fruit: {
      bg: 'bg-rose-500/15 dark:bg-rose-500/25',
      text: 'text-rose-700 dark:text-rose-300',
      border: 'border-rose-500/30',
    },
    Grain: {
      bg: 'bg-amber-500/15 dark:bg-amber-500/25',
      text: 'text-amber-700 dark:text-amber-300',
      border: 'border-amber-500/30',
    },
    Ornamental: {
      bg: 'bg-purple-500/15 dark:bg-purple-500/25',
      text: 'text-purple-700 dark:text-purple-300',
      border: 'border-purple-500/30',
    },
  };

  const badgeStyle = categoryColorMap[plant.category] || categoryColorMap.Vegetable;

  return (
    <div
      ref={cardRef}
      className="group relative flex flex-col justify-between bg-[#f8fcf9] dark:bg-[#1a231d] rounded-2xl border border-[#bbcabf]/50 hover:border-[#10b981]/50 shadow-xs hover:shadow-xl hover:shadow-[#10b981]/10 transition-all duration-300 overflow-hidden"
    >
      {/* 3D Model Stage with Lazy-loading */}
      <div className="p-3 pb-0">
        {isVisible ? (
          <Plant3DViewer
            modelPath={plant.model}
            plantType={plant.botanicalStyle.type}
            leafColor={plant.botanicalStyle.leafColor}
            accentColor={plant.botanicalStyle.accentColor}
            stemColor={plant.botanicalStyle.stemColor}
            height="h-56"
            badgeLabel={plant.category.toUpperCase()}
          />
        ) : (
          <div className="w-full h-56 rounded-2xl bg-[#e5f1e7]/40 dark:bg-[#1f2c23] animate-pulse flex flex-col items-center justify-center border border-[#10b981]/15">
            <span className="material-symbols-outlined text-[#10b981] text-3xl animate-spin">
              progress_activity
            </span>
            <span className="text-xs font-mono text-[#486555] mt-2">Loading 3D Specimen...</span>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          {/* Header Row: Category Badge & Disease Indicator */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
            >
              {plant.category}
            </span>
            <span className="text-[11px] font-mono text-[#486555] dark:text-[#9db6a4] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
              {plant.commonDiseases.length} Known Pathogens
            </span>
          </div>

          {/* Plant Name & Scientific Taxonomy */}
          <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans'] text-[#141e18] dark:text-[#f1fcf3] group-hover:text-[#006c49] dark:group-hover:text-[#4edea3] transition-colors">
            {plant.name}
          </h3>
          <p className="text-xs italic font-serif text-[#486555] dark:text-[#9db6a4] mt-0.5">
            {plant.scientificName}
          </p>

          {/* Quick Metrics: Sunlight & Water */}
          <div className="grid grid-cols-2 gap-2 my-3.5 pt-3 border-t border-[#bbcabf]/30">
            <div className="flex items-center gap-2 bg-[#f1fcf3] dark:bg-[#202c23] px-2.5 py-1.5 rounded-xl border border-[#bbcabf]/30">
              <span className="text-amber-500 text-sm">☀</span>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                  Sunlight
                </span>
                <span className="text-xs font-semibold text-[#141e18] dark:text-[#e2ece5] truncate">
                  {plant.sunlight.split('(')[0].trim()}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[#f1fcf3] dark:bg-[#202c23] px-2.5 py-1.5 rounded-xl border border-[#bbcabf]/30">
              <span className="text-sky-500 text-sm">💧</span>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono uppercase text-[#486555] dark:text-[#9db6a4]">
                  Water
                </span>
                <span className="text-xs font-semibold text-[#141e18] dark:text-[#e2ece5] truncate">
                  {plant.water.split('(')[0].trim()}
                </span>
              </div>
            </div>
          </div>

          {/* Short Description */}
          <p className="text-xs text-[#3c4a42] dark:text-[#c4d6c9] line-clamp-2 leading-relaxed">
            {plant.description}
          </p>
        </div>

        {/* Action Button Strip */}
        <div className="pt-3 border-t border-[#bbcabf]/30 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onExplore(plant)}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#006c49] hover:bg-[#005237] text-white text-xs font-semibold shadow-xs hover:shadow-md hover:shadow-[#006c49]/20 active:scale-98 transition-all cursor-pointer"
          >
            <span>Explore Plant</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>

          {onQuickScan && (
            <button
              type="button"
              onClick={() => onQuickScan(plant)}
              title={`Scan a ${plant.name} specimen for disease`}
              className="w-9 h-9 rounded-xl bg-[#c7e7d3]/50 hover:bg-[#c7e7d3] dark:bg-[#24352a] text-[#006c49] dark:text-[#4edea3] flex items-center justify-center border border-[#10b981]/30 active:scale-95 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">document_scanner</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
