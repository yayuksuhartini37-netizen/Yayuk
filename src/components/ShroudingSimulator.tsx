import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { SHROUD_LAYERS, SHROUDING_STEPS } from '../data/jenazahData';
import { Gender } from '../types/jenazah';

interface ShroudingSimulatorProps {
  gender: Gender;
  onGenderChange: (g: Gender) => void;
  onCompleteStage: () => void;
  onGoNextModule: () => void;
}

export function ShroudingSimulator({
  gender,
  onGenderChange,
  onCompleteStage,
  onGoNextModule,
}: ShroudingSimulatorProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentStep = SHROUDING_STEPS[stepIndex];
  const isLastStep = stepIndex === SHROUDING_STEPS.length - 1;

  useEffect(() => {
    if (isLastStep) {
      onCompleteStage();
    }
  }, [isLastStep, onCompleteStage]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= SHROUDING_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeLayerIds =
    gender === 'laki'
      ? currentStep.activeLayerIdsLaki
      : currentStep.activeLayerIdsPerempuan;

  const relevantLayers = SHROUD_LAYERS.filter(
    (layer) => layer.applicableTo === 'both' || layer.applicableTo === gender
  );

  const tieYPositions = [88, 122, 156, 192, 228, 264, 298];

  return (
    <div className="space-y-8">
      {/* Header & Gender Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Tahap 02</span>
            <span aria-hidden="true">·</span>
            <span>Fardhu Kifayah</span>
            <span aria-hidden="true">·</span>
            <span>{gender === 'laki' ? '3 Lapis Kain Utama' : '5 Lapis Kain Utama'}</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">
            Simulasi Mengafani Jenazah
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Pelajari penyusunan tali pengikat, lapisan kain kafan putih, wewangian, penempatan kapas, teknik melipat dari kiri ke kanan, hingga pengikatan tujuh simpul hidup.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
          <span className="text-xs text-slate-500">Pilih Ketentuan Lapisan</span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => onGenderChange('laki')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === 'laki'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Laki-laki (3 Lapis)
            </button>
            <button
              type="button"
              onClick={() => onGenderChange('perempuan')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === 'perempuan'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Perempuan (5 Lapis)
            </button>
          </div>
        </div>
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Interactive Shroud Layer Visualizer */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Layers className="w-4 h-4 text-emerald-700" />
                <span>
                  Lapisan Aktif:{' '}
                  {gender === 'laki'
                    ? '3 Lembar Kain Putih + 7 Tali'
                    : '2 Kain Luar + Izar + Khamish + Khimar + 7 Tali'}
                </span>
              </div>
              <span className="text-xs font-mono-tabular text-slate-600">
                Langkah {currentStep.stepNumber} / {SHROUDING_STEPS.length}
              </span>
            </div>

            {/* Interactive SVG Top-Down & Cross Section Stage */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6">
              <svg
                viewBox="0 0 720 360"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Diagram interaktif susunan kain kafan, tali pengikat, kapas, pelipatan, dan simpul sebelah kiri"
              >
                {/* Background Frame */}
                <rect
                  x="16"
                  y="16"
                  width="688"
                  height="328"
                  rx="12"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                />

                {/* Left side: Top-Down Shroud Assembly (x: 36..430) */}
                <text x="36" y="42" fontSize="11" fontWeight="600" fill="#475569">
                  TAMPAK ATAS HAMPARAN KAFAN
                </text>
                <text x="72" y="64" fontSize="10" fill="#64748B" textAnchor="middle">
                  Sisi Kanan Jenazah
                </text>
                <text x="394" y="64" fontSize="10" fill="#047857" fontWeight="600" textAnchor="middle">
                  Sisi Kiri (Simpul Tali)
                </text>

                {/* Mat / Tikar Alas */}
                <rect
                  x="56"
                  y="74"
                  width="354"
                  height="244"
                  rx="8"
                  fill="#F8FAFC"
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                />

                {/* 7 Tali Pengikat */}
                {activeLayerIds.includes('tali') &&
                  tieYPositions.map((y, idx) => (
                    <g key={y}>
                      <line
                        x1="64"
                        y1={y}
                        x2="402"
                        y2={y}
                        stroke={currentStep.isTied ? '#047857' : '#94A3B8'}
                        strokeWidth={currentStep.isTied ? '3' : '2.2'}
                        strokeLinecap="round"
                      />
                      <text x="48" y={y + 3} fontSize="9" fill="#64748B" textAnchor="end">
                        T{idx + 1}
                      </text>
                    </g>
                  ))}

                {/* Outer Shroud Layer 1 */}
                {activeLayerIds.includes('kafan-1') && !currentStep.isFolded && (
                  <rect
                    x="104"
                    y="78"
                    width="258"
                    height="236"
                    rx="4"
                    fill="#FFFFFF"
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                  />
                )}

                {/* Outer Shroud Layer 2 */}
                {activeLayerIds.includes('kafan-2') && !currentStep.isFolded && (
                  <rect
                    x="114"
                    y="84"
                    width="238"
                    height="224"
                    rx="4"
                    fill="#F8FAFC"
                    stroke="#CBD5E1"
                    strokeWidth="1.5"
                  />
                )}

                {/* Layer 3 (Laki) or Izar + Khamish (Perempuan) */}
                {gender === 'laki' &&
                  activeLayerIds.includes('kafan-3') &&
                  !currentStep.isFolded && (
                    <rect
                      x="124"
                      y="90"
                      width="218"
                      height="212"
                      rx="4"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                    />
                  )}

                {gender === 'perempuan' &&
                  activeLayerIds.includes('izar') &&
                  !currentStep.isFolded && (
                    <rect
                      x="148"
                      y="175"
                      width="170"
                      height="92"
                      rx="6"
                      fill="#F1F5F9"
                      stroke="#64748B"
                      strokeWidth="1.5"
                    />
                  )}

                {gender === 'perempuan' &&
                  activeLayerIds.includes('khamish') &&
                  !currentStep.isFolded && (
                    <rect
                      x="156"
                      y="120"
                      width="154"
                      height="112"
                      rx="6"
                      fill="#FFFFFF"
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                  )}

                {/* Silhouette / Wrapped Form when Step >= 3 */}
                {currentStep.stepNumber >= 3 && !currentStep.isFolded && (
                  <g>
                    {/* Veiled Body Outline */}
                    <ellipse
                      cx="233"
                      cy="108"
                      rx="22"
                      ry="20"
                      fill="#E2E8F0"
                      stroke="#64748B"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="193"
                      y="130"
                      width="80"
                      height="158"
                      rx="28"
                      fill="#E2E8F0"
                      stroke="#64748B"
                      strokeWidth="1.5"
                    />
                    {/* Khimar for Perempuan */}
                    {gender === 'perempuan' && activeLayerIds.includes('khimar') && (
                      <path
                        d="M 205 106 Q 233 78 261 106 L 269 148 L 197 148 Z"
                        fill="#FFFFFF"
                        fillOpacity="0.85"
                        stroke="#047857"
                        strokeWidth="1.5"
                      />
                    )}
                    <text
                      x="233"
                      y="206"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="#334155"
                    >
                      Posisi Jenazah
                    </text>
                  </g>
                )}

                {/* Fragrance & Camphor Specks (Step >= 2) */}
                {currentStep.fragranceSprinkled && !currentStep.isFolded && (
                  <g fill="#D97706" opacity="0.75">
                    {[
                      [136, 110],
                      [320, 118],
                      [144, 240],
                      [318, 250],
                      [138, 175],
                      [324, 185],
                    ].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="2.5" />
                    ))}
                    <text x="233" y="302" textAnchor="middle" fontSize="9.5" fill="#B45309">
                      Taburan Kapur Barus &amp; Wewangian Non-Alkohol
                    </text>
                  </g>
                )}

                {/* Cotton Wool Pads at Facial & Joint Points (Step 4) */}
                {currentStep.cottonPlaced && !currentStep.isFolded && (
                  <g>
                    {[
                      [224, 104],
                      [242, 104],
                      [233, 115],
                      [233, 168],
                      [215, 225],
                      [251, 225],
                    ].map(([cx, cy], i) => (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r="4"
                        fill="#FFFFFF"
                        stroke="#047857"
                        strokeWidth="1.5"
                      />
                    ))}
                  </g>
                )}

                {/* Folded State (Step 5 & 6) */}
                {currentStep.isFolded && (
                  <g>
                    {/* Wrapped White Cocoon */}
                    <path
                      d="M 192 80 Q 233 66 274 80 L 280 296 Q 233 312 186 296 Z"
                      fill="#FFFFFF"
                      stroke="#0F172A"
                      strokeWidth="2"
                    />
                    {/* Fold overlap diagonal line (Left over Right, then Right over Left) */}
                    <path
                      d="M 274 96 L 194 174 M 192 126 L 272 214"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <text x="233" y="182" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
                      Terlipat Rapi
                    </text>
                    <text x="233" y="198" textAnchor="middle" fontSize="9.5" fill="#475569">
                      (Kiri → Kanan, lalu Kanan → Kiri)
                    </text>

                    {/* Fold Direction Arrows on Step 5 */}
                    {!currentStep.isTied && (
                      <g>
                        <path
                          d="M 326 155 Q 290 140 264 155"
                          stroke="#047857"
                          strokeWidth="2"
                          fill="none"
                        />
                        <polygon points="264,151 256,158 267,159" fill="#047857" />
                        <path
                          d="M 140 185 Q 176 170 202 185"
                          stroke="#0284C7"
                          strokeWidth="2"
                          fill="none"
                        />
                        <polygon points="202,181 210,188 199,189" fill="#0284C7" />
                      </g>
                    )}

                    {/* 7 Ties & Left-Side Knots on Step 6 */}
                    {currentStep.isTied &&
                      tieYPositions.map((y, idx) => (
                        <g key={y}>
                          <line
                            x1="186"
                            y1={y}
                            x2="280"
                            y2={y}
                            stroke="#047857"
                            strokeWidth="2.5"
                          />
                          {/* Knot placed on RIGHT side of SVG = LEFT side of Jenazah */}
                          <circle cx="284" cy={y} r="4.5" fill="#047857" />
                          <text x="296" y={y + 3} fontSize="9" fontWeight="600" fill="#065F46">
                            Simpul {idx + 1}
                          </text>
                        </g>
                      ))}
                  </g>
                )}

                {/* Right Side: Cross-Section Stack Inspector (x: 448..684) */}
                <line x1="436" y1="36" x2="436" y2="324" stroke="#E2E8F0" strokeWidth="1" />
                <text x="454" y="42" fontSize="11" fontWeight="600" fill="#475569">
                  PENAMPANG LAPISAN ({gender === 'laki' ? '3 LAPIS' : '5 LAPIS'})
                </text>

                {relevantLayers.map((layer, idx) => {
                  const isLayerActive = activeLayerIds.includes(layer.id);
                  const boxY = 66 + idx * 42;
                  return (
                    <g key={layer.id}>
                      <rect
                        x="454"
                        y={boxY}
                        width="230"
                        height="34"
                        rx="6"
                        fill={isLayerActive ? '#ECFDF5' : '#F8FAFC'}
                        stroke={isLayerActive ? '#047857' : '#CBD5E1'}
                        strokeWidth={isLayerActive ? '1.5' : '1'}
                      />
                      <text
                        x="466"
                        y={boxY + 15}
                        fontSize="10.5"
                        fontWeight="600"
                        fill={isLayerActive ? '#065F46' : '#64748B'}
                      >
                        {idx + 1}. {layer.title}
                      </text>
                      <text
                        x="466"
                        y={boxY + 27}
                        fontSize="9"
                        fill={isLayerActive ? '#047857' : '#94A3B8'}
                      >
                        {isLayerActive ? 'Terpasang' : 'Belum terpasang'} · {layer.material}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIndex((p) => Math.max(0, p - 1));
                  }}
                  disabled={stepIndex === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                  <span>Sebelumnya</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Jeda Simulasi</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Putar Otomatis</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIndex((p) => Math.min(SHROUDING_STEPS.length - 1, p + 1));
                  }}
                  disabled={isLastStep}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Berikutnya</span>
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi</span>
              </button>
            </div>
          </div>

          {/* Step Explanation Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono-tabular font-semibold text-emerald-700">
                Tahap {currentStep.stepNumber} dari {SHROUDING_STEPS.length}
              </span>
              <span>
                Standar: {gender === 'laki' ? '3 Helai Kain Putih' : '5 Helai Kain Putih'}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
              {currentStep.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {gender === 'laki'
                ? currentStep.descriptionLaki
                : currentStep.descriptionPerempuan}
            </p>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-800">Dasar Sunnah: </span>
              Rasulullah SAW dikafani dengan tiga helai kain putih bersih dari bahan katun Yaman (Sahuliyah), tanpa baju dan tanpa sorban (HR. Bukhari &amp; Muslim). Untuk perempuan disunnahkan lima helai demi kesempurnaan menutup aurat.
            </div>
          </div>
        </div>

        {/* Right Zone: Step Navigation + Layer Spec */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Urutan Mengafani Jenazah
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Klik langkah untuk melihat perubahan susunan kain
                </p>
              </div>
              <span className="text-xs font-mono-tabular text-slate-600">
                {stepIndex + 1}/{SHROUDING_STEPS.length}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {SHROUDING_STEPS.map((step, idx) => {
                const isActive = idx === stepIndex;
                const isPassed = idx < stepIndex;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIndex(idx);
                    }}
                    className={`w-full text-left py-3.5 px-3 rounded-lg transition-colors flex items-start gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50/70 border border-emerald-200'
                        : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <span
                      className={`font-mono-tabular text-xs font-semibold px-2 py-0.5 rounded shrink-0 mt-0.5 ${
                        isActive
                          ? 'bg-emerald-700 text-white'
                          : isPassed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      0{step.stepNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-medium leading-snug ${
                          isActive ? 'text-emerald-950' : 'text-slate-800'
                        }`}
                      >
                        {step.title}
                      </p>
                    </div>
                    {isPassed && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                {isLastStep ? 'Tahap mengafani selesai.' : 'Lanjutkan ke tahap berikutnya:'}
              </span>
              <button
                type="button"
                onClick={() => {
                  onCompleteStage();
                  onGoNextModule();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lanjut ke Menyolatkan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Layer Measurement Reference Table */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Rincian Ukuran &amp; Fungsi Lapisan ({gender === 'laki' ? 'Laki-laki' : 'Perempuan'})
            </h3>
            <div className="divide-y divide-slate-100">
              {relevantLayers.map((layer) => (
                <div key={layer.id} className="py-3 first:pt-1 last:pb-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800">
                      {layer.title}
                    </span>
                    <span className="text-xs text-slate-500">{layer.measurementNote}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {layer.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
