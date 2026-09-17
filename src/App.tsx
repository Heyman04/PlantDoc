import React, { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ThreeBotanicalScene } from './components/ThreeBotanicalScene';
import { ScannerSection } from './components/ScannerSection';
import { SpectralDecomposition } from './components/SpectralDecomposition';
import { CareGuideModal } from './components/CareGuideModal';
import { ArticleModal } from './components/ArticleModal';
import { DiagnosticModal } from './components/DiagnosticModal';
import { PlantLibrary } from './components/PlantLibrary';
import { PlantDetailViewer } from './components/PlantDetailViewer';
import { Plant3DViewer } from './components/Plant3DViewer';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CARE_PROTOCOLS, LEARNING_ARTICLES, SPECIMEN_PRESETS } from './data/plantData';
import { CareProtocol, DiagnosisResult, LearningArticle, Plant } from './types';

export default function App() {
  const [activeDiagnosis, setActiveDiagnosis] = useState<DiagnosisResult | null>(null);
  const [activeProtocol, setActiveProtocol] = useState<CareProtocol | null>(null);
  const [activeArticle, setActiveArticle] = useState<LearningArticle | null>(null);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState<'scan' | 'garden' | 'treatments' | 'analytics'>('scan');

  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleStartDetection = () => {
    const el = document.getElementById('detection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCare = (protocolId?: 'care' | 'watering' | 'soil' | 'prevention') => {
    const target = CARE_PROTOCOLS.find((p) => p.id === protocolId) || CARE_PROTOCOLS[0];
    setActiveProtocol(target);
  };

  const handleScanPlant = (_plant?: Plant) => {
    setSelectedPlant(null);
    const el = document.getElementById('detection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMobileTabSelect = (tab: 'scan' | 'garden' | 'treatments' | 'analytics') => {
    setActiveMobileTab(tab);
    if (tab === 'scan') {
      const el = document.getElementById('detection');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'garden') {
      const el = document.getElementById('plant-care');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'treatments') {
      const el = document.getElementById('how-it-works');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'analytics') {
      const el = document.getElementById('technology');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#f1fcf3] text-[#141e18] font-['Inter'] antialiased selection:bg-[#10b981] selection:text-[#00422b] relative min-h-screen">
      {/* 1. Top Navigation Bar */}
      <Navbar
        onStartDetection={handleStartDetection}
        onOpenCare={handleOpenCare}
        onOpenAgronomist={() => setActiveDiagnosis(SPECIMEN_PRESETS[0].diagnosis)}
      />

      <main>
        {/* 2. Hero Section */}
        <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 overflow-hidden">
          {/* Ambient Botanical Glows */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-br from-[#10b981]/20 to-[#4de082]/15 blur-3xl rounded-full pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-8">
              {/* Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e5f1e7] border border-[#bbcabf]/60 shadow-xs mb-5">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse shadow-[0_0_8px_#10b981]" />
                <span className="text-[11px] font-semibold tracking-wider uppercase text-[#3c4a42]">
                  AI-POWERED PLANT CARE
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-['Plus_Jakarta_Sans'] text-4xl sm:text-5xl md:text-6xl text-[#141e18] tracking-tight font-extrabold mb-4 leading-tight">
                Understand Your Plants. <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-[#006c49] via-[#10b981] to-[#006d36] bg-clip-text text-transparent">
                  Grow Them Better.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-[#3c4a42] max-w-2xl mx-auto mb-8 leading-relaxed">
                Identify plant diseases from a single leaf image and get intelligent guidance to help your plants stay healthy.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <button
                  type="button"
                  onClick={handleStartDetection}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#006c49] to-[#10b981] text-white font-semibold text-sm shadow-lg shadow-[#10b981]/25 hover:shadow-[#10b981]/40 active:scale-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xl">center_focus_strong</span>
                  <span>Detect Plant Disease</span>
                </button>
                <a
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full glass-light text-[#141e18] font-semibold text-sm hover:bg-[#e0ebe2] active:scale-95 transition-all cursor-pointer"
                  href="#plant-care"
                >
                  <span className="material-symbols-outlined text-[#006c49] text-xl">potted_plant</span>
                  <span>Explore Plant Care</span>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-2 sm:gap-3 text-[#486555] text-xs sm:text-sm flex-wrap">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" /> Fast AI analysis
                </span>
                <span className="text-[#bbcabf]">•</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" /> Simple diagnosis
                </span>
                <span className="text-[#bbcabf]">•</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" /> Plant care guidance
                </span>
              </div>
            </div>

            {/* 3D Specimen Interactive Canvas & Floating HUD */}
            <div className="relative max-w-4xl mx-auto rounded-3xl p-2 sm:p-4 bg-gradient-to-b from-[#ebf7ed] to-[#e5f1e7] border border-[#bbcabf]/60 shadow-xl overflow-hidden">
              {/* Grid Overlay Pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

              {/* 3D Scene Container */}
              <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#f1fcf3]/40 to-[#e5f1e7]/60 border border-[#bbcabf]/40 min-h-[380px] sm:min-h-[420px] flex items-center justify-center">
                <ThreeBotanicalScene className="w-full h-[380px] sm:h-[420px]" />

                {/* Floating Overlay Card 1: Left / Top */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 glass-light rounded-xl p-3 sm:p-3.5 shadow-md border border-[#10b981]/30 flex items-center gap-3 backdrop-blur-md pointer-events-none transform hover:scale-105 transition-transform">
                  <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#006c49]/10 text-[#006c49]">
                    <span className="material-symbols-outlined text-lg">query_stats</span>
                    <span className="absolute inset-0 rounded-lg border border-[#10b981] animate-radar-pulse" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#486555] tracking-wider">AI Analysis</p>
                    <div className="flex items-center gap-1.5">
                      <span className="font-['Plus_Jakarta_Sans'] text-[#006c49] text-sm font-bold">94% Confidence</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping" />
                    </div>
                  </div>
                </div>

                {/* Floating Overlay Card 2: Right / Center */}
                <div className="absolute top-8 right-4 sm:top-12 sm:right-6 glass-light rounded-xl p-3 sm:p-3.5 shadow-md border border-[#10b981]/30 flex items-center gap-3 backdrop-blur-md pointer-events-none">
                  <div className="w-8 h-8 rounded-lg bg-[#10b981]/20 text-[#006c49] flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#486555] tracking-wider">Plant Health</p>
                    <p className="font-['Plus_Jakarta_Sans'] text-[#141e18] text-sm font-bold">Healthy Tissue</p>
                  </div>
                </div>

                {/* Floating Overlay Card 3: Bottom / Center-Left */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-8 glass-light rounded-xl p-3 sm:p-3.5 shadow-md border border-[#10b981]/30 flex items-center gap-3 backdrop-blur-md pointer-events-none">
                  <div className="w-8 h-8 rounded-lg bg-[#6dfe9c]/40 text-[#00431e] flex items-center justify-center">
                    <span className="material-symbols-outlined text-lg">shield</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#486555] tracking-wider">Telemetry</p>
                    <p className="font-['Plus_Jakarta_Sans'] text-[#141e18] text-sm font-bold">No Pathogens Detected</p>
                  </div>
                </div>

                {/* Optical Crosshairs */}
                <div className="absolute top-3 right-3 text-[#10b981]/40 pointer-events-none">
                  <span className="material-symbols-outlined text-sm">fullscreen</span>
                </div>
                <div className="absolute bottom-3 right-3 text-[#10b981]/40 pointer-events-none">
                  <span className="material-symbols-outlined text-sm">filter_center_focus</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Trust & Technical Metrics Section */}
        <section className="py-10 bg-[#ebf7ed]/70 border-y border-[#bbcabf]/40">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {/* Metric Card 1 */}
              <div className="glass-light p-4 rounded-2xl border border-[#bbcabf]/50 hover:border-[#10b981]/60 transition-all duration-200 flex flex-col gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#006c49]/10 text-[#006c49] flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">psychiatry</span>
                </div>
                <div>
                  <h3 className="text-base text-[#141e18] font-bold font-['Plus_Jakarta_Sans']">AI-Powered</h3>
                  <p className="text-xs text-[#486555] leading-relaxed">
                    Precision neural vision trained on extensive leaf pathology sets.
                  </p>
                </div>
              </div>

              {/* Metric Card 2 */}
              <div className="glass-light p-4 rounded-2xl border border-[#bbcabf]/50 hover:border-[#10b981]/60 transition-all duration-200 flex flex-col gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#10b981]/20 text-[#006c49] flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">bolt</span>
                </div>
                <div>
                  <h3 className="text-base text-[#141e18] font-bold font-['Plus_Jakarta_Sans']">Fast Analysis</h3>
                  <p className="text-xs text-[#486555] leading-relaxed">
                    Instant edge inference delivering diagnosis in under 3 seconds.
                  </p>
                </div>
              </div>

              {/* Metric Card 3 */}
              <div className="glass-light p-4 rounded-2xl border border-[#bbcabf]/50 hover:border-[#10b981]/60 transition-all duration-200 flex flex-col gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#006d36]/10 text-[#006d36] flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">eco</span>
                </div>
                <div>
                  <h3 className="text-base text-[#141e18] font-bold font-['Plus_Jakarta_Sans']">Plant Care</h3>
                  <p className="text-xs text-[#486555] leading-relaxed">
                    Botanist-backed holistic protocols customized to disease severity.
                  </p>
                </div>
              </div>

              {/* Metric Card 4 */}
              <div className="glass-light p-4 rounded-2xl border border-[#bbcabf]/50 hover:border-[#10b981]/60 transition-all duration-200 flex flex-col gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#c7e7d3] text-[#4c6959] flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">touch_app</span>
                </div>
                <div>
                  <h3 className="text-base text-[#141e18] font-bold font-['Plus_Jakarta_Sans']">Easy to Use</h3>
                  <p className="text-xs text-[#486555] leading-relaxed">
                    Single photo capture with mobile cameras—no complex hardware.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. How It Works Section ('From Leaf to Insight') */}
        <section className="py-16 md:py-24" id="how-it-works">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c7e7d3]/60 text-[#4c6959] text-xs font-semibold mb-3">
                <span className="material-symbols-outlined text-sm">route</span>
                <span>THREE-STAGE WORKFLOW</span>
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl text-[#141e18] font-bold mb-3 tracking-tight">
                From Leaf to Insight
              </h2>
              <p className="text-sm sm:text-base text-[#486555]">
                Three simple steps to understand what's happening with your plant.
              </p>
            </div>

            {/* 3 Connected Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              <div className="hidden md:block absolute top-1/2 left-16 right-16 h-0.5 bg-gradient-to-r from-[#10b981]/10 via-[#10b981]/40 to-[#10b981]/10 -translate-y-6 z-0" />

              {/* Step 01 */}
              <div className="relative z-10 glass-light rounded-2xl p-6 sm:p-8 border border-[#bbcabf]/70 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#e5f1e7] flex items-center justify-center text-[#006c49] border border-[#bbcabf]/60 shadow-xs">
                    <span className="material-symbols-outlined text-2xl">add_a_photo</span>
                  </div>
                  <span className="font-['Plus_Jakarta_Sans'] text-3xl text-[#486555]/30 font-extrabold tracking-tight">
                    01
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-lg text-[#141e18] font-bold mb-2">Upload</h3>
                <p className="text-sm text-[#486555] leading-relaxed">
                  Take a clear photo of your plant leaf in natural light and upload it through our scanner interface.
                </p>
                <div className="mt-4 pt-4 border-t border-[#bbcabf]/30 flex items-center text-xs text-[#006c49] font-medium gap-1">
                  <span className="material-symbols-outlined text-sm">check</span>
                  <span>Accepts mobile camera snapshots</span>
                </div>
              </div>

              {/* Step 02 */}
              <div className="relative z-10 glass-light rounded-2xl p-6 sm:p-8 border border-[#10b981]/40 shadow-lg shadow-[#10b981]/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#10b981]/20 flex items-center justify-center text-[#006c49] border border-[#10b981]/40 shadow-xs">
                    <span className="material-symbols-outlined text-2xl">neurology</span>
                  </div>
                  <span className="font-['Plus_Jakarta_Sans'] text-3xl text-[#006c49]/40 font-extrabold tracking-tight">
                    02
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-lg text-[#141e18] font-bold mb-2">Analyze</h3>
                <p className="text-sm text-[#486555] leading-relaxed">
                  Our AI analyzes the visual characteristics, textural anomalies, discoloration, and fungal patterns of the leaf.
                </p>
                <div className="mt-4 pt-4 border-t border-[#bbcabf]/30 flex items-center text-xs text-[#006c49] font-medium gap-1">
                  <span className="material-symbols-outlined text-sm">query_stats</span>
                  <span>Multi-layer convolutional inspection</span>
                </div>
              </div>

              {/* Step 03 */}
              <div className="relative z-10 glass-light rounded-2xl p-6 sm:p-8 border border-[#bbcabf]/70 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#11bb62]/20 flex items-center justify-center text-[#006d36] border border-[#11bb62]/30 shadow-xs">
                    <span className="material-symbols-outlined text-2xl">healing</span>
                  </div>
                  <span className="font-['Plus_Jakarta_Sans'] text-3xl text-[#486555]/30 font-extrabold tracking-tight">
                    03
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-lg text-[#141e18] font-bold mb-2">Understand</h3>
                <p className="text-sm text-[#486555] leading-relaxed">
                  Receive the detected disease, confidence level, and step-by-step organic or clinical plant-care guidance.
                </p>
                <div className="mt-4 pt-4 border-t border-[#bbcabf]/30 flex items-center text-xs text-[#006c49] font-medium gap-1">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  <span>Direct mitigation steps included</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. AI Detection Feature Section */}
        <ScannerSection onOpenDiagnosis={(diag) => setActiveDiagnosis(diag)} />

        {/* 6. Plant Care Section ('More Than Disease Detection') */}
        <section className="py-16 md:py-24" id="plant-care">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c7e7d3]/60 text-[#4c6959] text-xs font-semibold mb-3">
                <span className="material-symbols-outlined text-sm">local_florist</span>
                <span>HOLISTIC BOTANICAL CARE</span>
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl text-[#141e18] font-bold mb-3 tracking-tight">
                More Than Disease Detection
              </h2>
              <p className="text-sm sm:text-base text-[#486555]">
                Everything you need to understand and care for your plants through every stage of their lifecycle.
              </p>
            </div>

            {/* 4 Interactive Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CARE_PROTOCOLS.map((proto) => (
                <div
                  key={proto.id}
                  onClick={() => setActiveProtocol(proto)}
                  className="glass-light rounded-2xl p-6 border border-[#bbcabf]/60 hover:border-[#10b981]/70 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-200 group flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#c7e7d3]/50 text-[#006c49] flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                      {proto.emoji}
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans'] text-lg text-[#141e18] font-bold mb-2 group-hover:text-[#006c49] transition-colors">
                      {proto.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#486555] leading-relaxed">
                      {proto.shortSummary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#bbcabf]/30 flex items-center justify-between text-xs text-[#006c49] font-semibold">
                    <span>{proto.actionText}</span>
                    <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. 3D Feature Technology Showcase */}
        <SpectralDecomposition onStartDetection={handleStartDetection} />

        {/* 8. Learning Section ('Learn. Grow. Protect.') */}
        <section className="py-16 md:py-24" id="learning">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c7e7d3]/60 text-[#4c6959] text-xs font-semibold mb-3">
                  <span className="material-symbols-outlined text-sm">menu_book</span>
                  <span>BOTANICAL KNOWLEDGE BASE</span>
                </div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl text-[#141e18] font-bold tracking-tight">
                  Learn. Grow. Protect.
                </h2>
                <p className="text-sm sm:text-base text-[#486555] max-w-xl mt-1">
                  Expand your gardening acumen with verified guides compiled by agronomists and plant biologists.
                </p>
              </div>

              {/* Subtly Enhanced Hero 3D Botanical Element & Micro-message */}
              <div className="flex items-center gap-3 bg-[#e5f1e7]/80 dark:bg-[#1a231d]/80 backdrop-blur-md p-2.5 rounded-2xl border border-[#10b981]/30 shadow-xs self-start lg:self-auto">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden relative shrink-0 border border-[#10b981]/20 bg-white/60 dark:bg-black/40">
                  <Plant3DViewer
                    plantType="tomato"
                    interactive={false}
                    autoRotate={true}
                    height="h-full"
                    showControls={false}
                    className="!rounded-xl"
                  />
                </div>
                <div className="flex flex-col pr-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#006c49] dark:text-[#4edea3] font-mono">
                      Interactive 3D Specimens
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-[#141e18] dark:text-[#f1fcf3] tracking-tight">
                    Explore. Understand. Grow.
                  </span>
                  <span className="text-[10px] text-[#486555] dark:text-[#9db6a4]">
                    Inspect foliage, rotate & explore care requirements
                  </span>
                </div>
              </div>

              {/* Scroll hints for horizontal cards */}
              <div className="hidden sm:flex items-center gap-2 self-end">
                <button
                  type="button"
                  aria-label="Previous card"
                  onClick={() => scrollCarousel('left')}
                  className="p-2 rounded-full border border-[#bbcabf] hover:bg-[#e5f1e7] active:scale-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">arrow_back</span>
                </button>
                <button
                  type="button"
                  aria-label="Next card"
                  onClick={() => scrollCarousel('right')}
                  className="p-2 rounded-full border border-[#bbcabf] hover:bg-[#e5f1e7] active:scale-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Horizontal Swipeable Educational Cards */}
            <div
              ref={carouselRef}
              className="flex gap-6 overflow-x-auto pb-6 pt-2 hide-scrollbar snap-x snap-mandatory"
            >
              {LEARNING_ARTICLES.map((article) => (
                <div
                  key={article.id}
                  onClick={() => setActiveArticle(article)}
                  className="min-w-[290px] sm:min-w-[340px] max-w-[340px] glass-light rounded-2xl p-6 border border-[#bbcabf]/70 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all flex flex-col justify-between snap-start cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${article.badgeBg} ${article.badgeText}`}>
                        {article.category}
                      </span>
                      <span className="material-symbols-outlined text-[#486555] text-lg">
                        {article.icon}
                      </span>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans'] text-base sm:text-lg text-[#141e18] font-bold mb-2 group-hover:text-[#006c49] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#486555] leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs text-[#006c49] font-semibold group-hover:underline">
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive 3D Plant Library Section */}
            <PlantLibrary
              onExplorePlant={(plant) => setSelectedPlant(plant)}
              onScanPlant={handleScanPlant}
            />
          </div>
        </section>

        {/* 9. Final High-Impact CTA */}
        <section className="py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-[#006c49] via-[#006d36] to-[#29332c] text-white shadow-2xl overflow-hidden border border-[#10b981]/30">
              {/* Subtle Botanical Pattern Decor */}
              <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#10b981]/20 blur-2xl pointer-events-none" />
              <div className="absolute top-6 right-8 text-[#6ffbbe]/20 pointer-events-none hidden sm:block">
                <span className="material-symbols-outlined text-9xl">psychiatry</span>
              </div>

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[#6ffbbe] text-xs font-semibold mb-4 border border-white/20">
                  <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
                  <span>INSTANT BOTANICAL CLARITY</span>
                </span>

                <h2 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white leading-tight">
                  Give Your Plants a Smarter Start.
                </h2>

                <p className="text-sm sm:text-base text-[#e8f4ea]/90 mb-8 leading-relaxed">
                  Upload a leaf and discover what your plant is trying to tell you.
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <button
                    type="button"
                    onClick={handleStartDetection}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#10b981] text-[#00422b] font-bold text-sm shadow-lg shadow-[#10b981]/30 hover:bg-[#6dfe9c] active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-xl">document_scanner</span>
                    <span>Detect Plant Disease</span>
                  </button>

                  <span className="text-xs text-[#e8f4ea]/75 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">lock_open</span>
                    <span>No complicated setup. Just upload a photo.</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* 11. Mobile Bottom Navigation Bar */}
      <MobileBottomNav activeTab={activeMobileTab} onSelectTab={handleMobileTabSelect} />

      {/* Modals */}
      <DiagnosticModal
        diagnosis={activeDiagnosis}
        onClose={() => setActiveDiagnosis(null)}
      />

      <CareGuideModal
        protocol={activeProtocol}
        onClose={() => setActiveProtocol(null)}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <PlantDetailViewer
        plant={selectedPlant}
        onClose={() => setSelectedPlant(null)}
        onScanPlant={handleScanPlant}
        onOpenCareProtocol={handleOpenCare}
        onOpenArticle={(articleId) => {
          const target = LEARNING_ARTICLES.find((a) => a.id === articleId);
          if (target) setActiveArticle(target);
        }}
      />
    </div>
  );
}
