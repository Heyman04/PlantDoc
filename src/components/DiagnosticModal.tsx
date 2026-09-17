import React, { useState } from 'react';
import { DiagnosisResult, LesionHotspot } from '../types';

interface DiagnosticModalProps {
  diagnosis: DiagnosisResult | null;
  onClose: () => void;
  onAskAgronomist?: (question: string) => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  diagnosis,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'treatment' | 'prevention' | 'chat'>('overview');
  const [selectedLesion, setSelectedLesion] = useState<LesionHotspot | null>(null);
  const [userQuery, setUserQuery] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: diagnosis
        ? `Hello! I'm your AgroVision AI botanical specialist. I've analyzed this ${diagnosis.plantName} specimen (${diagnosis.diseaseName}, ${diagnosis.confidence}% confidence). What questions do you have about treatment or recovery?`
        : 'Hello! Ask me any questions about plant pathology and care.',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  if (!diagnosis) return null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim()) return;

    const query = userQuery.trim();
    setUserQuery('');
    setChatMessages((prev) => [...prev, { sender: 'user', text: query }]);
    setIsTyping(true);

    try {
      const res = await fetch('/api/agronomist-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: query,
          diagnosisContext: {
            plant: diagnosis.plantName,
            disease: diagnosis.diseaseName,
            pathogen: diagnosis.pathogenTaxonomy,
            confidence: diagnosis.confidence,
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setChatMessages((prev) => [...prev, { sender: 'ai', text: data.reply }]);
      } else {
        // Fallback intelligent response
        setTimeout(() => {
          setChatMessages((prev) => [
            ...prev,
            {
              sender: 'ai',
              text: `Regarding ${diagnosis.diseaseName}: I recommend immediately quarantining the plant to stop spore dissemination. Trim heavily necrotic tissue with alcohol-sterilized bypass shears, ensure no water lands on the foliage during watering, and apply a 0.5% neem oil emulsion or Bacillus subtilis bioprotectant weekly.`,
            },
          ]);
        }, 600);
      }
    } catch {
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `Regarding ${diagnosis.diseaseName}: I recommend immediately isolating this specimen. Trim affected tissue with alcohol-sterilized bypass shears, ensure no water lands on the foliage during watering, and apply a 0.5% neem oil emulsion or Bacillus subtilis bioprotectant weekly.`,
          },
        ]);
      }, 600);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#f1fcf3] dark:bg-[#141e18] rounded-3xl shadow-2xl border border-[#10b981]/40 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#bbcabf]/30 bg-[#e5f1e7]/80 dark:bg-[#29332c]/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#10b981]/20 flex items-center justify-center text-[#006c49] dark:text-[#4edea3]">
              <span className="material-symbols-outlined text-2xl">document_scanner</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#141e18] dark:text-[#e8f4ea]">
                  {diagnosis.diseaseName}
                </h3>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                    diagnosis.status === 'healthy'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : diagnosis.status === 'critical'
                      ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {diagnosis.confidence}% Confidence
                </span>
              </div>
              <p className="text-xs text-[#486555] dark:text-[#afceba] font-mono">
                {diagnosis.plantName} • {diagnosis.pathogenTaxonomy}
              </p>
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

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-[#bbcabf]/20 bg-[#ebf7ed]/50 dark:bg-[#1a261e]/50 overflow-x-auto hide-scrollbar">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`pb-2.5 px-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-[#006c49] text-[#006c49] dark:border-[#4edea3] dark:text-[#4edea3]'
                : 'border-transparent text-[#486555] hover:text-[#006c49]'
            }`}
          >
            Diagnostic Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('treatment')}
            className={`pb-2.5 px-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'treatment'
                ? 'border-[#006c49] text-[#006c49] dark:border-[#4edea3] dark:text-[#4edea3]'
                : 'border-transparent text-[#486555] hover:text-[#006c49]'
            }`}
          >
            Treatment Protocols
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('prevention')}
            className={`pb-2.5 px-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'prevention'
                ? 'border-[#006c49] text-[#006c49] dark:border-[#4edea3] dark:text-[#4edea3]'
                : 'border-transparent text-[#486555] hover:text-[#006c49]'
            }`}
          >
            Prevention & Climate
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`pb-2.5 px-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'chat'
                ? 'border-[#006c49] text-[#006c49] dark:border-[#4edea3] dark:text-[#4edea3]'
                : 'border-transparent text-[#486555] hover:text-[#006c49]'
            }`}
          >
            <span className="material-symbols-outlined text-base">psychiatry</span>
            <span>Ask Agronomist AI</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Leaf Image with Hotspot Overlays */}
              <div className="md:col-span-6 space-y-3">
                <div className="relative rounded-2xl overflow-hidden border border-[#10b981]/30 bg-black/40 aspect-[4/3] flex items-center justify-center">
                  <img
                    src={diagnosis.imageUrl}
                    alt={diagnosis.diseaseName}
                    className="w-full h-full object-cover"
                  />

                  {/* Hotspots */}
                  {diagnosis.lesions.map((lesion) => {
                    const isSelected = selectedLesion?.id === lesion.id;
                    return (
                      <div
                        key={lesion.id}
                        onClick={() => setSelectedLesion(lesion)}
                        style={{
                          left: `${lesion.xPercent}%`,
                          top: `${lesion.yPercent}%`,
                          width: `${lesion.widthPercent}%`,
                          height: `${lesion.heightPercent}%`,
                        }}
                        className={`absolute border-2 rounded-sm cursor-pointer transition-all ${
                          isSelected
                            ? 'border-yellow-400 bg-yellow-400/25 shadow-[0_0_12px_rgba(250,204,21,0.8)]'
                            : 'border-[#10b981] bg-[#10b981]/15 hover:bg-[#10b981]/30'
                        }`}
                      >
                        <span className="absolute -top-5 left-0 bg-[#006c49] text-white text-[9px] font-mono px-1 py-0.5 rounded shadow-xs whitespace-nowrap">
                          {lesion.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {selectedLesion && (
                  <div className="p-3 rounded-xl bg-[#c7e7d3]/60 text-xs border border-[#10b981]/40">
                    <p className="font-bold text-[#006c49] flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">filter_center_focus</span>
                      Selected Hotspot: {selectedLesion.label}
                    </p>
                    <p className="text-[#3c4a42] mt-0.5">{selectedLesion.tissueCondition}</p>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/30">
                    <p className="text-[10px] text-[#486555] uppercase font-bold">Chlorophyll</p>
                    <p className="font-bold text-[#006c49] dark:text-[#4edea3] mt-0.5">{diagnosis.chlorophyllIndex}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/30">
                    <p className="text-[10px] text-[#486555] uppercase font-bold">Turgor</p>
                    <p className="font-bold text-[#006c49] dark:text-[#4edea3] mt-0.5">{diagnosis.turgorPressure}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/30">
                    <p className="text-[10px] text-[#486555] uppercase font-bold">Necrosis</p>
                    <p className="font-bold text-[#006c49] dark:text-[#4edea3] mt-0.5">{diagnosis.necrosisRisk}</p>
                  </div>
                </div>
              </div>

              {/* Right: Pathological Summary */}
              <div className="md:col-span-6 space-y-4">
                <div>
                  <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider">Clinical Summary</h4>
                  <p className="text-sm text-[#3c4a42] dark:text-[#dae5dc] mt-1 leading-relaxed">
                    {diagnosis.summary}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider">Biological Explanation</h4>
                  <p className="text-xs text-[#486555] dark:text-[#dae5dc] mt-1 leading-relaxed">
                    {diagnosis.biologicalExplanation}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider mb-2">Primary Symptoms Detected</h4>
                  <ul className="space-y-1.5">
                    {diagnosis.symptoms.map((symptom, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#3c4a42] dark:text-[#dae5dc]">
                        <span className="material-symbols-outlined text-[#10b981] text-sm mt-0.5">check_circle</span>
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-amber-600 text-lg mt-0.5">warning</span>
                  <div>
                    <span className="font-bold">Quarantine Status: </span>
                    {diagnosis.treatmentGuidance.quarantineRequired
                      ? 'Strict isolation recommended to prevent airborne or contact transmission to neighboring plants.'
                      : 'Safe for communal display with regular monitoring.'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'treatment' && (
            <div className="space-y-6">
              {/* Immediate Triage */}
              <div className="p-4 rounded-2xl bg-[#c7e7d3]/40 border border-[#10b981]/30">
                <div className="flex items-center gap-2 text-[#006c49] font-bold text-sm mb-1">
                  <span className="material-symbols-outlined">bolt</span>
                  <span>Immediate Action Step</span>
                </div>
                <p className="text-sm text-[#3c4a42] leading-relaxed">
                  {diagnosis.treatmentGuidance.immediateAction}
                </p>
              </div>

              {/* Biological Remedies */}
              <div>
                <h4 className="font-bold text-base text-[#006c49] flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined">eco</span>
                  <span>Organic & Biological Solutions</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {diagnosis.treatmentGuidance.biologicalTreatment.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40 flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#10b981]/20 text-[#006c49] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs text-[#3c4a42] dark:text-[#dae5dc] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical Solutions */}
              <div>
                <h4 className="font-bold text-base text-[#486555] flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined">biotech</span>
                  <span>Clinical / Commercial Formulations</span>
                </h4>
                <div className="space-y-2">
                  {diagnosis.treatmentGuidance.clinicalFungicide.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/60 dark:bg-white/5 border border-[#bbcabf]/30 flex items-center gap-3 text-xs text-[#3c4a42] dark:text-[#dae5dc]">
                      <span className="material-symbols-outlined text-[#486555] text-base">medication</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'prevention' && (
            <div className="space-y-6">
              {/* Climate Matrix */}
              <div>
                <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider mb-3">Ideal Climate Envelope</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40">
                    <div className="flex items-center gap-2 text-teal-600 font-bold text-xs mb-1">
                      <span className="material-symbols-outlined text-base">humidity_mid</span>
                      <span>Relative Humidity</span>
                    </div>
                    <p className="text-sm font-bold text-[#141e18] dark:text-[#e8f4ea]">
                      {diagnosis.climateRequirements.optimalHumidity}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40">
                    <div className="flex items-center gap-2 text-amber-600 font-bold text-xs mb-1">
                      <span className="material-symbols-outlined text-base">thermostat</span>
                      <span>Ambient Temperature</span>
                    </div>
                    <p className="text-sm font-bold text-[#141e18] dark:text-[#e8f4ea]">
                      {diagnosis.climateRequirements.optimalTemp}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/80 dark:bg-white/5 border border-[#bbcabf]/40">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-xs mb-1">
                      <span className="material-symbols-outlined text-base">wb_sunny</span>
                      <span>Light Intensity</span>
                    </div>
                    <p className="text-sm font-bold text-[#141e18] dark:text-[#e8f4ea]">
                      {diagnosis.climateRequirements.lightingAdjustment}
                    </p>
                  </div>
                </div>
              </div>

              {/* Prevention Rules */}
              <div>
                <h4 className="font-bold text-sm text-[#006c49] uppercase tracking-wider mb-3">Long-Term Prevention Protocols</h4>
                <div className="space-y-2.5">
                  {diagnosis.preventionProtocols.map((protocol, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#e5f1e7] dark:bg-[#29332c] border border-[#bbcabf]/30 flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#10b981] text-lg mt-0.5">verified_user</span>
                      <p className="text-xs text-[#3c4a42] dark:text-[#dae5dc] leading-relaxed">{protocol}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="flex flex-col h-[420px] bg-white/70 dark:bg-black/30 rounded-2xl border border-[#bbcabf]/40 p-4">
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-3">
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2.5 ${
                      msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                        msg.sender === 'user'
                          ? 'bg-[#006c49] text-white'
                          : 'bg-[#10b981]/20 text-[#006c49]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">
                        {msg.sender === 'user' ? 'person' : 'psychiatry'}
                      </span>
                    </div>
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#006c49] text-white rounded-tr-none'
                          : 'bg-[#e5f1e7] dark:bg-[#29332c] text-[#141e18] dark:text-[#e8f4ea] rounded-tl-none border border-[#bbcabf]/30'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center gap-2 text-xs text-[#486555] italic">
                    <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
                    <span>Agronomist AI is formulating botanical diagnosis...</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  placeholder={`Ask a question about ${diagnosis.diseaseName}...`}
                  className="flex-1 px-4 py-2 rounded-full bg-white dark:bg-[#141e18] border border-[#bbcabf] text-xs focus:outline-hidden focus:border-[#10b981] text-[#141e18] dark:text-[#e8f4ea]"
                />
                <button
                  type="submit"
                  disabled={!userQuery.trim() || isTyping}
                  className="px-5 py-2 rounded-full bg-[#006c49] text-white text-xs font-semibold hover:bg-[#006c49]/90 disabled:opacity-50 cursor-pointer"
                >
                  Send
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 border-t border-[#bbcabf]/30 bg-[#e5f1e7]/60 dark:bg-[#29332c]/60 flex items-center justify-between">
          <div className="text-[11px] text-[#486555] dark:text-[#afceba]">
            Telemetry: {diagnosis.modelIdentifier} • Latency: {diagnosis.inferenceTimeMs}ms
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#006c49] text-white text-xs font-bold hover:bg-[#006c49]/90 transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
