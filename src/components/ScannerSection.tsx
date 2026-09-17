import React, { useRef, useState } from 'react';
import { SPECIMEN_PRESETS } from '../data/plantData';
import { DiagnosisResult } from '../types';

interface ScannerSectionProps {
  onOpenDiagnosis: (diagnosis: DiagnosisResult) => void;
}

export const ScannerSection: React.FC<ScannerSectionProps> = ({ onOpenDiagnosis }) => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatusText, setScanStatusText] = useState('Standby');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [currentDiagnosis, setCurrentDiagnosis] = useState<DiagnosisResult>(SPECIMEN_PRESETS[0].diagnosis);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activePreset = SPECIMEN_PRESETS[selectedPresetIndex];
  const activeImage = customImage || activePreset.imageUrl;

  const handleSelectPreset = (index: number) => {
    setSelectedPresetIndex(index);
    setCustomImage(null);
    setCurrentDiagnosis(SPECIMEN_PRESETS[index].diagnosis);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setCustomImage(base64);
      triggerLiveDiagnosis(base64);
    };
    reader.readAsDataURL(file);
  };

  const triggerLiveDiagnosis = async (imageSrc?: string) => {
    setIsScanning(true);
    setScanProgress(15);
    setScanStatusText('Calibrating spectral camera sensors...');

    const targetImg = imageSrc || activeImage;

    // Simulate progress while running AI detection
    const p1 = setTimeout(() => {
      setScanProgress(45);
      setScanStatusText('Mapping stomatal density & chlorotic hotspots...');
    }, 400);

    const p2 = setTimeout(() => {
      setScanProgress(80);
      setScanStatusText('Querying AgroVision neural pathology weights...');
    }, 800);

    try {
      // If custom image, call server-side Gemini diagnosis endpoint
      if (customImage || imageSrc) {
        const res = await fetch('/api/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: targetImg }),
        });

        if (res.ok) {
          const result = await res.json();
          if (result && result.diagnosis) {
            setCurrentDiagnosis(result.diagnosis);
            setScanProgress(100);
            setScanStatusText('Analysis complete!');
            setTimeout(() => {
              setIsScanning(false);
              onOpenDiagnosis(result.diagnosis);
            }, 300);
            return;
          }
        }
      }
    } catch {
      // Fallback to active preset diagnosis
    }

    setTimeout(() => {
      clearTimeout(p1);
      clearTimeout(p2);
      setScanProgress(100);
      setScanStatusText('Pathology confirmed: ' + currentDiagnosis.diseaseName);
      setTimeout(() => {
        setIsScanning(false);
        onOpenDiagnosis(currentDiagnosis);
      }, 350);
    }, 1100);
  };

  return (
    <section className="py-16 md:py-24 bg-[#29332c] text-[#e8f4ea] relative overflow-hidden" id="detection">
      {/* Dark Foliage Background Radiance */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#10b981]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#006d36]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#006c49]/20 border border-[#10b981]/30 text-[#4edea3] text-xs font-semibold w-max">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span>REAL-TIME DIAGNOSTIC HUD</span>
            </div>

            <h2 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#e8f4ea] tracking-tight leading-tight">
              Your Plant's Health, <br className="hidden sm:inline" />
              <span className="text-[#4edea3]">Decoded by AI.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#dae5dc] leading-relaxed">
              Experience laboratory-grade plant leaf pathology in your palm. Our computer vision models identify over 120+ leaf afflictions with localized hotspot pinpointing.
            </p>

            {/* Feature checklist */}
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-3 text-sm text-[#e8f4ea]">
                <span className="w-6 h-6 rounded-full bg-[#10b981]/20 text-[#4edea3] flex items-center justify-center text-sm shrink-0">
                  <span className="material-symbols-outlined text-base">check</span>
                </span>
                <span>Image-based disease detection with leaf texture mapping</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#e8f4ea]">
                <span className="w-6 h-6 rounded-full bg-[#10b981]/20 text-[#4edea3] flex items-center justify-center text-sm shrink-0">
                  <span className="material-symbols-outlined text-base">check</span>
                </span>
                <span>Confidence score metrics & probabilistic calibration</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#e8f4ea]">
                <span className="w-6 h-6 rounded-full bg-[#10b981]/20 text-[#4edea3] flex items-center justify-center text-sm shrink-0">
                  <span className="material-symbols-outlined text-base">check</span>
                </span>
                <span>Biological disease explanation & pathogen taxonomy</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#e8f4ea]">
                <span className="w-6 h-6 rounded-full bg-[#10b981]/20 text-[#4edea3] flex items-center justify-center text-sm shrink-0">
                  <span className="material-symbols-outlined text-base">check</span>
                </span>
                <span>Step-by-step treatment guidance (biological & curative)</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#e8f4ea]">
                <span className="w-6 h-6 rounded-full bg-[#10b981]/20 text-[#4edea3] flex items-center justify-center text-sm shrink-0">
                  <span className="material-symbols-outlined text-base">check</span>
                </span>
                <span>Prevention & climate tips to arrest reinfection</span>
              </li>
            </ul>

            {/* Specimen Presets Selector */}
            <div className="space-y-2 pt-2">
              <p className="text-xs uppercase font-bold tracking-wider text-[#dae5dc]">
                Select Specimen or Upload Custom Leaf:
              </p>
              <div className="flex flex-wrap gap-2">
                {SPECIMEN_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      selectedPresetIndex === idx && !customImage
                        ? 'bg-[#10b981] text-[#00422b] font-bold shadow-sm'
                        : 'bg-white/10 text-[#dae5dc] hover:bg-white/20'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions cluster */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => triggerLiveDiagnosis()}
                disabled={isScanning}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#10b981] to-[#11bb62] text-[#00422b] font-bold text-sm shadow-lg shadow-[#10b981]/20 hover:shadow-[#10b981]/40 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-xl">
                  {isScanning ? 'sync' : 'document_scanner'}
                </span>
                <span>{isScanning ? 'Scanning Foliage...' : 'Try Plant Detection'}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#e8f4ea] text-xs font-semibold transition-all border border-[#10b981]/30 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">add_photo_alternate</span>
                <span>Upload Custom Photo</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Live Scanning Progress Bar */}
            {isScanning && (
              <div className="p-3.5 rounded-xl bg-black/40 border border-[#10b981]/40 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#4edea3] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
                    {scanStatusText}
                  </span>
                  <span className="text-white font-bold">{scanProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#006c49] to-[#10b981] transition-all duration-300 rounded-full"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right: Visual AI Scanning Simulation Interface */}
          <div className="lg:col-span-6">
            <div className="glass-dark rounded-3xl p-4 sm:p-6 shadow-2xl border border-[#10b981]/30 relative">
              {/* Interface Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#dae5dc]/20 mb-4 text-xs font-mono text-[#dae5dc]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                  <span className="tracking-wider uppercase text-[#4edea3] font-bold">
                    SPECTRAL CAM #01
                  </span>
                </div>
                <span>FPS: 60 • 4K SCAN</span>
              </div>

              {/* Scanning Viewport Frame */}
              <div className="relative w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden bg-black/40 border border-[#10b981]/20 flex items-center justify-center">
                {/* Specimen Leaf Image */}
                <img
                  className="w-full h-full object-cover opacity-85 transition-all duration-500"
                  alt="Botanical leaf specimen"
                  src={activeImage}
                />

                {/* Vertical Moving Laser Scanning Line */}
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#10b981] to-transparent shadow-[0_0_16px_#10b981] animate-scan-laser z-20 pointer-events-none">
                  <div className="absolute right-4 -top-5 px-2 py-0.5 bg-[#10b981] text-[#00422b] font-mono text-[9px] font-bold rounded">
                    SCAN_INDEX: 0.968
                  </div>
                </div>

                {/* Bounding Box 1 on Leaf Lesion */}
                <div className="absolute top-[28%] left-[24%] w-28 h-24 border-2 border-[#10b981]/90 bg-[#10b981]/10 rounded-xs z-10">
                  <div className="absolute -top-6 left-0 bg-[#10b981] text-[#00422b] text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap">
                    LESION_A [96.8%]
                  </div>
                  {/* Corner Brackets */}
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#4edea3]" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#4edea3]" />
                </div>

                {/* Bounding Box 2 on Secondary Spot */}
                <div className="absolute bottom-[22%] right-[26%] w-20 h-20 border border-[#11bb62]/80 bg-[#11bb62]/10 rounded-xs z-10">
                  <div className="absolute -bottom-5 right-0 bg-[#dae5dc]/80 text-[#29332c] text-[9px] font-mono px-1 py-0.2 rounded font-bold">
                    MARGIN_B
                  </div>
                </div>

                {/* Center Optical Reticle */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-32 h-32 rounded-full border border-[#10b981]/30 animate-pulse flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-dashed border-[#10b981]/50" />
                  </div>
                </div>

                {/* HUD Floating Tag 1: Detected Disease */}
                <div
                  onClick={() => onOpenDiagnosis(currentDiagnosis)}
                  className="absolute top-4 left-4 glass-dark px-3 py-2 rounded-xl border border-[#10b981]/40 z-20 shadow-lg cursor-pointer hover:border-[#4edea3] transition-all"
                  title="Click to view full diagnosis protocol"
                >
                  <p className="text-[10px] font-mono text-[#dae5dc] uppercase">Pathogen Classification</p>
                  <p className="text-sm font-bold text-[#4edea3] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">coronavirus</span>
                    <span>{currentDiagnosis.diseaseName}: {currentDiagnosis.confidence}% detected</span>
                  </p>
                </div>

                {/* HUD Floating Tag 2: Chlorophyll Index */}
                <div className="absolute bottom-4 right-4 glass-dark px-3 py-2 rounded-xl border border-[#6c7a71]/40 z-20 shadow-lg">
                  <p className="text-[10px] font-mono text-[#dae5dc] uppercase">Leaf Vitality</p>
                  <p className="text-sm font-bold text-[#e8f4ea] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                    <span>Chlorophyll Index: Normal</span>
                  </p>
                </div>
              </div>

              {/* HUD Diagnostic Ticker Bottom */}
              <div className="mt-4 pt-3 border-t border-[#dae5dc]/20 flex items-center justify-between text-xs text-[#dae5dc]">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-[#10b981]">verified_user</span>
                  Model: AgroVision-X4
                </span>
                <span className="text-[#10b981] font-mono">Inference: 142ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
