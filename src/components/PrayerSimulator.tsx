import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { IMAGES, PRAYER_TAKBIR_STEPS } from '../data/jenazahData';
import { Gender, PrayerRole } from '../types/jenazah';
import { ResilientImage } from './ResilientImage';

interface PrayerSimulatorProps {
  gender: Gender;
  onGenderChange: (g: Gender) => void;
  onCompleteStage: () => void;
  onGoNextModule: () => void;
}

export function PrayerSimulator({
  gender,
  onGenderChange,
  onCompleteStage,
  onGoNextModule,
}: PrayerSimulatorProps) {
  const [role, setRole] = useState<PrayerRole>('imam');
  const [takbirIdx, setTakbirIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentTakbir = PRAYER_TAKBIR_STEPS[takbirIdx];
  const isLastTakbir = takbirIdx === PRAYER_TAKBIR_STEPS.length - 1;

  useEffect(() => {
    if (isLastTakbir) {
      onCompleteStage();
    }
  }, [isLastTakbir, onCompleteStage]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop speech when changing takbir or gender
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [takbirIdx, gender, role]);

  const handleToggleRead = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToRead =
      gender === 'laki'
        ? currentTakbir.arabicLaki.replace(/۝/g, ' ')
        : currentTakbir.arabicPerempuan.replace(/۝/g, ' ');

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Dynamic Niat Text
  const niatArabic =
    gender === 'laki'
      ? role === 'imam'
        ? 'أُصَلِّي عَلَى هٰذَا الْمَيِّتِ أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ إِمَامًا لِلّٰهِ تَعَالَى'
        : 'أُصَلِّي عَلَى هٰذَا الْمَيِّتِ أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ مَأْمُومًا لِلّٰهِ تَعَالَى'
      : role === 'imam'
        ? 'أُصَلِّي عَلَى هٰذِهِ الْمَيِّتَةِ أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ إِمَامًا لِلّٰهِ تَعَالَى'
        : 'أُصَلِّي عَلَى هٰذِهِ الْمَيِّتَةِ أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ مَأْمُومًا لِلّٰهِ تَعَالَى';

  const niatLatin =
    gender === 'laki'
      ? role === 'imam'
        ? 'Uṣallī ‘alā hādzal mayyiti arba‘a takbīrātin farḍa kifāyatin imāman lillāhi ta‘ālā'
        : 'Uṣallī ‘alā hādzal mayyiti arba‘a takbīrātin farḍa kifāyatin ma’mūman lillāhi ta‘ālā'
      : role === 'imam'
        ? 'Uṣallī ‘alā hādzihil mayyitati arba‘a takbīrātin farḍa kifāyatin imāman lillāhi ta‘ālā'
        : 'Uṣallī ‘alā hādzihil mayyitati arba‘a takbīrātin farḍa kifāyatin ma’mūman lillāhi ta‘ālā';

  const niatTranslation = `Saya berniat menyolatkan jenazah (${gender === 'laki' ? 'laki-laki' : 'perempuan'}) ini empat kali takbir fardhu kifayah sebagai ${role === 'imam' ? 'imam' : 'makmum'} karena Allah Ta’ala.`;

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-slate-200 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Tahap 03</span>
            <span aria-hidden="true">·</span>
            <span>Fardhu Kifayah</span>
            <span aria-hidden="true">·</span>
            <span>4 Takbir Tanpa Ruku’ &amp; Sujud</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">
            Simulasi Menyolatkan Jenazah
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Atur jenis kelamin jenazah dan peran jamaah untuk melihat perbedaan posisi berdiri imam, penyesuaian lafaz niat, serta bacaan pada keempat takbir shalat jenazah.
          </p>
        </div>

        {/* Dual Segmented Controls */}
        <div className="flex flex-wrap items-end gap-4 shrink-0">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-slate-500">Jenazah</span>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => onGenderChange('laki')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  gender === 'laki'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Laki-laki
              </button>
              <button
                type="button"
                onClick={() => onGenderChange('perempuan')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  gender === 'perempuan'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Perempuan
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-slate-500">Peran Jamaah</span>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => setRole('imam')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  role === 'imam'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Imam
              </button>
              <button
                type="button"
                onClick={() => setRole('makmum')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  role === 'makmum'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Makmum
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Floor Plan Diagram + 4 Takbir Stage */}
        <div className="lg:col-span-7 space-y-6">
          {/* Interactive Shaf & Imam Position Floor Plan */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Compass className="w-4 h-4 text-emerald-700" />
                <span>
                  Denah Posisi Imam:{' '}
                  {gender === 'laki'
                    ? 'Sejajar Kepala Jenazah (Utara)'
                    : 'Sejajar Bagian Tengah Tubuh / Perut'}
                </span>
              </div>
              <span className="text-xs text-slate-500">
                Arah Kiblat di depan jamaah
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
              <svg
                viewBox="0 0 720 310"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Denah posisi imam, makmum, dan keranda jenazah menghadap kiblat"
              >
                <rect
                  x="14"
                  y="14"
                  width="692"
                  height="282"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                />

                {/* Kiblat Mihrab Wall at Top */}
                <path
                  d="M 300 14 L 300 32 Q 360 54 420 32 L 420 14"
                  fill="#ECFDF5"
                  stroke="#047857"
                  strokeWidth="1.5"
                />
                <text x="360" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065F46">
                  ARAH KIBLAT (MIHRAB)
                </text>

                {/* Compass Indicator */}
                <text x="48" y="42" fontSize="10" fontWeight="600" fill="#64748B">
                  ← UTARA (KEPALA)
                </text>
                <text x="672" y="42" textAnchor="end" fontSize="10" fontWeight="600" fill="#64748B">
                  SELATAN (KAKI) →
                </text>

                {/* Keranda / Jenazah Bier Horizontal (Head on Left/North, Feet on Right/South) */}
                <rect
                  x="190"
                  y="62"
                  width="340"
                  height="56"
                  rx="8"
                  fill="#F8FAFC"
                  stroke="#334155"
                  strokeWidth="2"
                />
                {/* Head marker inside keranda */}
                <circle cx="232" cy="90" r="16" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
                <text x="232" y="94" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F172A">
                  Kepala
                </text>

                {/* Mid-section marker inside keranda */}
                <rect
                  x="275"
                  y="74"
                  width="170"
                  height="32"
                  rx="6"
                  fill="#F1F5F9"
                  stroke="#94A3B8"
                  strokeDasharray="3 3"
                />
                <text x="360" y="94" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">
                  Tengah Tubuh (Perut / Pinggul)
                </text>

                {/* Feet marker inside keranda */}
                <text x="490" y="94" textAnchor="middle" fontSize="9.5" fill="#64748B">
                  Kaki
                </text>

                {/* Alignment Guide Line between Jenazah and Imam */}
                <line
                  x1={gender === 'laki' ? 232 : 360}
                  y1="118"
                  x2={gender === 'laki' ? 232 : 360}
                  y2="148"
                  stroke="#047857"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />

                {/* Imam Position (Shifts between x=232 for Laki and x=360 for Perempuan) */}
                <g
                  style={{
                    transform: `translateX(${gender === 'laki' ? 0 : 128}px)`,
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <rect
                    x="182"
                    y="150"
                    width="100"
                    height="36"
                    rx="6"
                    fill={role === 'imam' ? '#047857' : '#ECFDF5'}
                    stroke="#047857"
                    strokeWidth="2"
                  />
                  <text
                    x="232"
                    y="172"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={role === 'imam' ? '#FFFFFF' : '#065F46'}
                  >
                    IMAM
                  </text>
                </g>

                {/* Makmum Rows (3 Sunnah Rows) */}
                {[212, 248].map((rowY, rIdx) => (
                  <g key={rowY}>
                    <text x="48" y={rowY + 18} fontSize="10" fill="#64748B">
                      Shaf {rIdx + 1}
                    </text>
                    {[150, 210, 270, 330, 390, 450, 510, 570].map((colX, cIdx) => {
                      const isUserMakmum = role === 'makmum' && rIdx === 0 && cIdx === 3;
                      return (
                        <rect
                          key={colX}
                          x={colX}
                          y={rowY}
                          width="46"
                          height="24"
                          rx="4"
                          fill={isUserMakmum ? '#047857' : '#F1F5F9'}
                          stroke={isUserMakmum ? '#047857' : '#CBD5E1'}
                          strokeWidth="1.2"
                        />
                      );
                    })}
                  </g>
                ))}
                <text x="360" y="286" textAnchor="middle" fontSize="9.5" fill="#64748B">
                  Disunnahkan membentuk minimal 3 shaf jamaah yang lurus dan rapat (HR. Abu Dawud)
                </text>
              </svg>
            </div>
          </div>

          {/* Interactive 4-Takbir Reading & Posture Stage */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
            {/* Takbir Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PRAYER_TAKBIR_STEPS.map((step, idx) => (
                <button
                  key={step.takbirNumber}
                  type="button"
                  onClick={() => setTakbirIdx(idx)}
                  className={`px-3 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                    idx === takbirIdx
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="font-mono-tabular block text-[11px] opacity-80">
                    0{step.takbirNumber}
                  </span>
                  <span className="block truncate font-semibold">{step.label}</span>
                </button>
              ))}
            </div>

            {/* Active Takbir Content */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-mono-tabular text-emerald-700 font-semibold">
                    {currentTakbir.label}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-0.5">
                    {currentTakbir.title}
                  </h2>
                </div>

                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleToggleRead}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-4 h-4 text-emerald-700" />
                        <span>Hentikan Suara</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-emerald-700" />
                        <span>Dengarkan Lafaz</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-800">Gerakan &amp; Sikap: </span>
                {currentTakbir.postureNote}
              </p>

              {/* Arabic, Latin, Translation Box */}
              <div className="p-5 sm:p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <p className="font-arabic text-2xl sm:text-[1.75rem] text-slate-900 text-right">
                  {gender === 'laki'
                    ? currentTakbir.arabicLaki
                    : currentTakbir.arabicPerempuan}
                </p>

                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <p className="text-sm font-medium italic text-slate-800 leading-relaxed">
                    {gender === 'laki'
                      ? currentTakbir.latinLaki
                      : currentTakbir.latinPerempuan}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Artinya: “
                    {gender === 'laki'
                      ? currentTakbir.translationLaki
                      : currentTakbir.translationPerempuan}
                    ”
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Keterangan Fiqih: {currentTakbir.dalilNote}
              </p>
            </div>

            {/* Step Navigation Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setTakbirIdx((p) => Math.max(0, p - 1))}
                disabled={takbirIdx === 0}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
              >
                Takbir Sebelumnya
              </button>

              {!isLastTakbir ? (
                <button
                  type="button"
                  onClick={() => setTakbirIdx((p) => Math.min(3, p + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Takbir Berikutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onCompleteStage();
                    onGoNextModule();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Lanjut ke Evaluasi Kuis</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Zone: Dynamic Niat Card + Syarat Sah + Visual Reference */}
        <div className="lg:col-span-5 space-y-6">
          {/* Dynamic Niat Box */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-semibold text-slate-900">
                Niat Shalat Jenazah
              </h3>
              <span className="text-xs font-medium text-emerald-700">
                {gender === 'laki' ? 'Laki-laki' : 'Perempuan'} ·{' '}
                {role === 'imam' ? 'Imam' : 'Makmum'}
              </span>
            </div>

            <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-lg space-y-3">
              <p className="font-arabic text-xl text-slate-900 text-right">
                {niatArabic}
              </p>
              <p className="text-sm font-medium italic text-slate-800">
                {niatLatin}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Artinya: “{niatTranslation}”
              </p>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Perhatikan perubahan dhamir: <span className="font-medium text-slate-700">hādzal mayyiti</span> (laki-laki) menjadi <span className="font-medium text-slate-700">hādzihil mayyitati</span> (perempuan), serta kata <span className="font-medium text-slate-700">imāman / ma’mūman</span>.
            </p>
          </div>

          {/* Syarat & Rukun Summary */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Rukun Shalat Jenazah (7 Perkara)
            </h3>
            <ol className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs text-emerald-700 font-semibold mt-0.5">01</span>
                <span>Niat di dalam hati bersamaan dengan takbir pertama.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs text-emerald-700 font-semibold mt-0.5">02</span>
                <span>Berdiri tegak bagi yang mampu (tidak ada ruku’ dan sujud).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs text-emerald-700 font-semibold mt-0.5">03</span>
                <span>Membaca empat kali takbir (termasuk takbiratul ihram).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs text-emerald-700 font-semibold mt-0.5">04</span>
                <span>Membaca Surah Al-Fatihah setelah takbir pertama.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs text-emerald-700 font-semibold mt-0.5">05</span>
                <span>Membaca shalawat atas Nabi Muhammad SAW setelah takbir kedua.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs text-emerald-700 font-semibold mt-0.5">06</span>
                <span>Mendoakan jenazah secara khusus setelah takbir ketiga.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs text-emerald-700 font-semibold mt-0.5">07</span>
                <span>Mengucapkan salam ke kanan dan ke kiri setelah takbir keempat.</span>
              </li>
            </ol>
          </div>

          {/* Prayer Hall Visual */}
          <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <ResilientImage
                src={IMAGES.shafShalat}
                alt="Ruang shalat masjid menghadap mihrab dengan barisan shaf yang rapi dan tenang"
                className="w-full h-full object-cover"
                fallbackTitle="Shaf Shalat Jenazah"
                fallbackSubtitle="Jamaah berdiri lurus menghadap kiblat di belakang imam"
              />
            </div>
            <figcaption className="p-4 border-t border-slate-200 text-xs text-slate-600">
              Shalat jenazah diutamakan dilakukan secara berjamaah di masjid atau mushalla dengan meluruskan barisan shaf.
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
