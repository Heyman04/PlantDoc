import React, { useState, useMemo } from 'react';
import { Plant } from '../types';
import { PLANTS_DATA } from '../data/plants';
import { Plant3DCard } from './Plant3DCard';

interface PlantLibraryProps {
  onExplorePlant: (plant: Plant) => void;
  onScanPlant?: (plant: Plant) => void;
}

export const PlantLibrary: React.FC<PlantLibraryProps> = ({ onExplorePlant, onScanPlant }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Vegetable', 'Fruit', 'Grain', 'Ornamental'];

  const filteredPlants = useMemo(() => {
    return PLANTS_DATA.filter((plant) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'All' || plant.category.toLowerCase() === selectedCategory.toLowerCase();

      if (!matchesCategory) return false;

      // Search query filter
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const nameMatch = plant.name.toLowerCase().includes(q);
      const sciMatch = plant.scientificName.toLowerCase().includes(q);
      const catMatch = plant.category.toLowerCase().includes(q);
      const descMatch = plant.description.toLowerCase().includes(q);
      const diseaseMatch = plant.commonDiseases.some(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.symptoms.toLowerCase().includes(q) ||
          d.treatment.toLowerCase().includes(q)
      );
      const pestMatch = plant.commonPests.some((p) => p.toLowerCase().includes(q));

      return nameMatch || sciMatch || catMatch || descMatch || diseaseMatch || pestMatch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="mt-16 pt-16 border-t border-[#bbcabf]/30">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10b981]/15 text-[#006c49] dark:text-[#4edea3] text-xs font-semibold mb-3 border border-[#10b981]/30">
            <span className="material-symbols-outlined text-sm">psychiatry</span>
            <span>INTERACTIVE 3D BOTANICAL SPECIMENS</span>
          </div>
          <h3 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl text-[#141e18] dark:text-[#f1fcf3] font-bold tracking-tight">
            Explore Plants
          </h3>
          <p className="text-sm sm:text-base text-[#486555] dark:text-[#afceba] max-w-2xl mt-1">
            Discover plants, understand their needs, and learn how to keep them healthy. Rotate and inspect real-time 3D models of staple crops, fruits, and ornamentals.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-end">
          <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-[#c7e7d3]/50 dark:bg-[#1f2c23] border border-[#10b981]/30 text-[#006c49] dark:text-[#4edea3]">
            {filteredPlants.length} of {PLANTS_DATA.length} Specimens
          </span>
        </div>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="p-4 rounded-2xl bg-[#f8fcf9] dark:bg-[#1a231d] border border-[#bbcabf]/40 shadow-xs mb-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#486555] dark:text-[#9db6a4] text-lg pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search plants, crops, diseases, or categories (e.g. Tomato, Blight)..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#141e18] border border-[#bbcabf]/50 text-xs sm:text-sm text-[#141e18] dark:text-[#f1fcf3] placeholder:text-[#486555]/70 focus:outline-none focus:border-[#10b981] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#486555] hover:text-black dark:hover:text-white"
            >
              <span className="material-symbols-outlined text-sm">cancel</span>
            </button>
          )}
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-[#006c49] text-white shadow-xs'
                  : 'bg-white dark:bg-[#141e18] text-[#486555] dark:text-[#afceba] hover:bg-[#e5f1e7] dark:hover:bg-[#202c23] border border-[#bbcabf]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of 3D Plant Cards */}
      {filteredPlants.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlants.map((plant) => (
            <Plant3DCard
              key={plant.id}
              plant={plant}
              onExplore={onExplorePlant}
              onQuickScan={onScanPlant}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center rounded-2xl bg-[#f8fcf9] dark:bg-[#1a231d] border border-[#bbcabf]/40 p-8">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#c7e7d3]/50 flex items-center justify-center text-[#006c49] mb-4">
            <span className="material-symbols-outlined text-3xl">psychiatry</span>
          </div>
          <h4 className="text-base font-bold text-[#141e18] dark:text-[#f1fcf3]">
            No plant specimens match your filter
          </h4>
          <p className="text-xs text-[#486555] dark:text-[#9db6a4] max-w-sm mx-auto mt-1 mb-4">
            Try adjusting your search keywords or reset the category filter to view all available plants.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="px-4 py-2 rounded-xl bg-[#006c49] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
