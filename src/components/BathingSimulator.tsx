import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  UserCheck,
} from 'lucide-react';
import { BATHING_STEPS } from '../data/jenazahData';
import { BathingZoneId, Gender } from '../types/jenazah';

interface BathingSimulatorProps {
  gender: Gender;
  onGenderChange: (g: Gender) => void;
  onCompleteStage: () => void;
  onGoNextModule: () => void;
}

export function BathingSimulator({
  gender,
  onGenderChange,
  onCompleteStage,
  onGoNextModule,
}: BathingSimulatorProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentStep = BATHING_STEPS[stepIndex];
  const isLastStep = stepIndex === BATHING_STEPS.length - 1;

  useEffect(() => {
    if (isLastStep) {
      onCompleteStage();
    }
  }, [isLastStep, onCompleteStage]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= BATHING_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSelectZone = (zoneId: BathingZoneId) => {
    const idx = BATHING_STEPS.findIndex((s) => s.zoneId === zoneId);
    if (idx !== -1) {
      setIsPlaying(false);
      setStepIndex(idx);
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(BATHING_STEPS.length - 1, prev + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  // Dynamic Arabic niat adjusting for gender
  const dynamicArabicNiat =
    currentStep.stepNumber === 2
      ? gender === 'laki'
        ? 'نَوَيْتُ الْغُسْلَ أَدَاءً عَنْ هٰذَا الْمَيِّتِ لِلّٰهِ تَعَالَى'
        : 'نَوَيْتُ الْغُسْلَ أَدَاءً عَنْ هٰذِهِ الْمَيِّتَةِ لِلّٰهِ تَعَالَى'
      : currentStep.stepNumber === 4
        ? gender === 'laki'
          ? 'نَوَيْتُ الْوُضُوءَ لِهٰذَا الْمَيِّتِ لِلّٰهِ تَعَالَى'
          : 'نَوَيْتُ الْوُضُوءَ لِهٰذِهِ الْمَيِّتَةِ لِلّٰهِ تَعَالَى'
        : currentStep.arabicText;

  const dynamicLatinNiat =
    currentStep.stepNumber === 2
      ? gender === 'laki'
        ? 'Nawaitul ghusla adā’an ‘an hādzal mayyiti lillāhi ta‘ālā'
        : 'Nawaitul ghusla adā’an ‘an hādzihil mayyitati lillāhi ta‘ālā'
      : currentStep.stepNumber === 4
        ? gender === 'laki'
          ? 'Nawaitul wudhū’a lihādzal mayyiti lillāhi ta‘ālā'
          : 'Nawaitul wudhū’a lihādzihil mayyitati lillāhi ta‘ālā'
        : currentStep.latinText;

  const dynamicTranslationNiat =
    currentStep.stepNumber === 2
      ? gender === 'laki'
        ? 'Saya niat memandikan untuk menunaikan kewajiban atas jenazah (laki-laki) ini karena Allah Ta’ala.'
        : 'Saya niat memandikan untuk menunaikan kewajiban atas jenazah (perempuan) ini karena Allah Ta’ala.'
      : currentStep.stepNumber === 4
        ? gender === 'laki'
          ? 'Saya niat mewudhukan jenazah (laki-laki) ini karena Allah Ta’ala.'
          : 'Saya niat mewudhukan jenazah (perempuan) ini karena Allah Ta’ala.'
        : currentStep.translation;

  return (
    <div className="space-y-8">
      {/* Module Header & Workspace Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Tahap 01</span>
            <span aria-hidden="true">·</span>
            <span>Fardhu Kifayah</span>
            <span aria-hidden="true">·</span>
            <span>7 Langkah Interaktif</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">
            Simulasi Memandikan Jenazah
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Klik zona pada diagram dipan pemandian atau gunakan kontrol langkah untuk mempelajari tata cara memandikan jenazah secara runtut dan menjaga kehormatan aurat.
          </p>
        </div>

        {/* Gender Segmented Switch */}
        <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
          <span className="text-xs text-slate-500">Pilih Kondisi Jenazah</span>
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
              Jenazah Laki-laki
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
              Jenazah Perempuan
            </button>
          </div>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout: Left Interactive Stage (7 cols) + Right Control & Concept Deck (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Interactive Visual Stage */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <UserCheck className="w-4 h-4 text-emerald-700" />
                <span>
                  Petugas Wajib:{' '}
                  {gender === 'laki'
                    ? 'Laki-laki (atau Istri / Mahram)'
                    : 'Perempuan (atau Suami / Mahram)'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-slate-600">
                <Droplets className="w-4 h-4 text-sky-600" />
                <span>
                  Status Air:{' '}
                  {currentStep.waterEffect === 'none'
                    ? 'Persiapan'
                    : currentStep.waterEffect === 'cleanse'
                      ? 'Air Bersih (Istinja’)'
                      : currentStep.waterEffect === 'wash'
                        ? 'Air Mutlak + Bidara'
                        : 'Bilasan Kapur Barus'}
                </span>
              </div>
            </div>

            {/* Respectful Interactive SVG Schematic of Bathing Bier (Dipan) */}
            <div className="relative bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 overflow-hidden">
              <svg
                viewBox="0 0 720 340"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Diagram interaktif tata cara memandikan jenazah di atas dipan tertutup tabir"
              >
                {/* Privacy Screen / Tabir Backdrop */}
                <rect
                  x="24"
                  y="20"
                  width="672"
                  height="300"
                  rx="12"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                />
                <text x="44" y="46" fontSize="11" fill="#64748B" fontWeight="600">
                  RUANG TERTUTUP TABIR · DIPAN PEMANDIAN (KEPALA SEDIKIT DITINGGIKAN)
                </text>

                {/* Dipan / Bathing Table Base */}
                <path
                  d="M 85 238 L 635 238 L 635 256 L 85 256 Z"
                  fill="#CBD5E1"
                />
                <rect x="115" y="256" width="16" height="44" fill="#94A3B8" rx="2" />
                <rect x="589" y="256" width="16" height="44" fill="#94A3B8" rx="2" />

                {/* Drainage flow hint */}
                <path
                  d="M 595 258 Q 615 275 635 292"
                  stroke="#BAE6FD"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="4 4"
                />
                <text x="530" y="308" fontSize="10" fill="#64748B">
                  Saluran aliran air pemandian
                </text>

                {/* Elevated Head Pillow Support */}
                <path
                  d="M 102 238 L 195 206 L 195 238 Z"
                  fill="#E2E8F0"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />

                {/* Respectful Veiled Silhouette on Dipan */}
                {/* Head Zone (Step 5: Kepala & Rambut) */}
                <g
                  onClick={() => handleSelectZone('kepala')}
                  className="cursor-pointer"
                >
                  <ellipse
                    cx="155"
                    cy="185"
                    rx="34"
                    ry="26"
                    fill={currentStep.zoneId === 'kepala' ? '#D1FAE5' : '#F1F5F9'}
                    stroke={currentStep.zoneId === 'kepala' ? '#047857' : '#94A3B8'}
                    strokeWidth={currentStep.zoneId === 'kepala' ? '2.5' : '1.5'}
                  />
                  <text
                    x="155"
                    y="189"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={currentStep.zoneId === 'kepala' ? '#065F46' : '#334155'}
                  >
                    Kepala
                  </text>
                </g>

                {/* Wudhu / Wajah & Tangan Zone (Step 4) */}
                <g
                  onClick={() => handleSelectZone('wudhu')}
                  className="cursor-pointer"
                >
                  <rect
                    x="198"
                    y="164"
                    width="96"
                    height="68"
                    rx="10"
                    fill={currentStep.zoneId === 'wudhu' ? '#D1FAE5' : '#F8FAFC'}
                    stroke={currentStep.zoneId === 'wudhu' ? '#047857' : '#94A3B8'}
                    strokeWidth={currentStep.zoneId === 'wudhu' ? '2.5' : '1.5'}
                  />
                  <text
                    x="246"
                    y="196"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={currentStep.zoneId === 'wudhu' ? '#065F46' : '#334155'}
                  >
                    Wudhu
                  </text>
                  <text
                    x="246"
                    y="212"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#64748B"
                  >
                    Wajah &amp; Tangan
                  </text>
                </g>

                {/* Aurat Cover Cloth & Abdomen Zone (Step 1, 3, 6, 7) */}
                <g
                  onClick={() => handleSelectZone('perut')}
                  className="cursor-pointer"
                >
                  {/* Kain Basahan Penutup Aurat */}
                  <rect
                    x="294"
                    y="156"
                    width="180"
                    height="80"
                    rx="12"
                    fill={
                      currentStep.zoneId === 'aurat' ||
                      currentStep.zoneId === 'perut' ||
                      currentStep.zoneId === 'tubuh' ||
                      currentStep.zoneId === 'kapur'
                        ? '#ECFDF5'
                        : '#E2E8F0'
                    }
                    stroke={
                      currentStep.zoneId === 'aurat' ||
                      currentStep.zoneId === 'perut' ||
                      currentStep.zoneId === 'tubuh' ||
                      currentStep.zoneId === 'kapur'
                        ? '#047857'
                        : '#64748B'
                    }
                    strokeWidth="2"
                  />
                  <text
                    x="384"
                    y="188"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#0F172A"
                  >
                    Kain Penutup Aurat
                  </text>
                  <text
                    x="384"
                    y="206"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#475569"
                  >
                    {gender === 'laki'
                      ? 'Menutup Pusar hingga Lutut'
                      : 'Menutup Dada hingga Mata Kaki'}
                  </text>
                  {currentStep.zoneId === 'perut' && (
                    <text
                      x="384"
                      y="224"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="#B45309"
                    >
                      Tekan Perut Lembut + Istinja’
                    </text>
                  )}
                </g>

                {/* Lower Legs / Kaki Zone (Step 6: Tubuh Kanan -> Kiri) */}
                <g
                  onClick={() => handleSelectZone('tubuh')}
                  className="cursor-pointer"
                >
                  <rect
                    x="474"
                    y="170"
                    width="136"
                    height="62"
                    rx="10"
                    fill={
                      currentStep.zoneId === 'tubuh' || currentStep.zoneId === 'kapur'
                        ? '#D1FAE5'
                        : '#F8FAFC'
                    }
                    stroke={
                      currentStep.zoneId === 'tubuh' || currentStep.zoneId === 'kapur'
                        ? '#047857'
                        : '#94A3B8'
                    }
                    strokeWidth={
                      currentStep.zoneId === 'tubuh' || currentStep.zoneId === 'kapur'
                        ? '2.5'
                        : '1.5'
                    }
                  />
                  <text
                    x="542"
                    y="198"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#334155"
                  >
                    Kaki &amp; Tubuh
                  </text>
                  <text
                    x="542"
                    y="214"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#64748B"
                  >
                    Kanan → Kiri (3x/Ganjil)
                  </text>
                </g>

                {/* Directional Flow Arrows for Step 6 */}
                {currentStep.zoneId === 'tubuh' && (
                  <g>
                    <path
                      d="M 170 132 L 570 132"
                      stroke="#047857"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <polygon points="570,127 582,132 570,137" fill="#047857" />
                    <text
                      x="375"
                      y="122"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#047857"
                    >
                      Arah Siraman: Bagian Kanan Dahulu → Lalu Kiri (3x / 5x / 7x)
                    </text>
                  </g>
                )}

                {/* Animated Water / Camphor Droplets when washing */}
                {currentStep.waterEffect !== 'none' && (
                  <g>
                    {[155, 246, 345, 425, 535].map((xPos, idx) => (
                      <g
                        key={xPos}
                        className="animate-water-drop"
                        style={{ animationDelay: `${idx * 220}ms` }}
                      >
                        <path
                          d={`M ${xPos} 86 C ${xPos - 5} 95, ${xPos - 5} 102, ${xPos} 102 C ${xPos + 5} 102, ${xPos + 5} 95, ${xPos} 86 Z`}
                          fill={
                            currentStep.waterEffect === 'camphor'
                              ? '#059669'
                              : currentStep.waterEffect === 'cleanse'
                                ? '#0284C7'
                                : '#0EA5E9'
                          }
                        />
                      </g>
                    ))}
                  </g>
                )}

                {/* Niat Callout Anchor at Top */}
                {currentStep.zoneId === 'niat' && (
                  <g>
                    <rect
                      x="180"
                      y="72"
                      width="360"
                      height="52"
                      rx="8"
                      fill="#ECFDF5"
                      stroke="#047857"
                      strokeWidth="1.5"
                    />
                    <text
                      x="360"
                      y="94"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill="#065F46"
                    >
                      Membaca Basmalah &amp; Niat Memandikan Jenazah
                    </text>
                    <text
                      x="360"
                      y="112"
                      textAnchor="middle"
                      fontSize="10.5"
                      fill="#047857"
                    >
                      Dilakukan sebelum menyentuh dan menyiramkan air ke jasad
                    </text>
                  </g>
                )}
              </svg>

              {/* Interactive Zone Quick Selector Bar */}
              <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-500">
                  Klik area pada gambar atau pilih zona fokus:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {BATHING_STEPS.map((s) => (
                    <button
                      key={s.stepNumber}
                      type="button"
                      onClick={() => handleSelectZone(s.zoneId)}
                      className={`px-2.5 py-1 text-xs font-mono-tabular rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        s.stepNumber === currentStep.stepNumber
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      0{s.stepNumber}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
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
                  onClick={handleNext}
                  disabled={isLastStep}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Berikutnya</span>
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi</span>
              </button>
            </div>
          </div>

          {/* Step Detail & Prayer Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-mono-tabular font-semibold text-emerald-700">
                Langkah {currentStep.stepNumber} dari {BATHING_STEPS.length}
              </span>
              <span>
                Ketentuan {gender === 'laki' ? 'Jenazah Laki-laki' : 'Jenazah Perempuan'}
              </span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
                {currentStep.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
                {currentStep.summary}
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs font-semibold text-slate-800 mb-1">
                Penyesuaian Khusus ({gender === 'laki' ? 'Laki-laki' : 'Perempuan'})
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {gender === 'laki' ? currentStep.detailLaki : currentStep.detailPerempuan}
              </p>
            </div>

            {dynamicArabicNiat && (
              <div className="p-5 bg-emerald-50/50 border border-emerald-200 rounded-lg space-y-2.5">
                <p className="text-xs font-semibold text-emerald-800">
                  Lafaz Niat ({gender === 'laki' ? 'Jenazah Laki-laki' : 'Jenazah Perempuan'})
                </p>
                <p className="font-arabic text-xl sm:text-2xl text-slate-900 text-right">
                  {dynamicArabicNiat}
                </p>
                <p className="text-sm font-medium italic text-slate-800">
                  {dynamicLatinNiat}
                </p>
                <p className="text-xs sm:text-sm text-slate-600">
                  Artinya: “{dynamicTranslationNiat}”
                </p>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-slate-800">
                Catatan Praktik di Lapangan
              </p>
              <ul className="space-y-1.5">
                {currentStep.practicalTips.map((tip, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-emerald-700 mt-1">
                      0{idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Zone: 7-Step Sequence Deck */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Urutan Memandikan Jenazah
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pilih langkah mana saja untuk memeriksa detailnya
              </p>
            </div>
            <span className="text-xs font-mono-tabular text-slate-600">
              {stepIndex + 1}/{BATHING_STEPS.length}
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {BATHING_STEPS.map((step, idx) => {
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
              {isLastStep ? 'Tahap memandikan selesai.' : 'Lanjutkan ke tahap berikutnya:'}
            </span>
            <button
              type="button"
              onClick={() => {
                onCompleteStage();
                onGoNextModule();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Lanjut ke Mengafani</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
