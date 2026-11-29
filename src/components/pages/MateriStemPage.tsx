import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Scale,
  Volume2,
} from 'lucide-react';
import { MATERIAL_TOPICS } from '../../data/mpiData';
import { Gender, PageId } from '../../types/mpi';
import { soundEngine } from '../../utils/soundEngine';

interface MateriStemPageProps {
  gender: Gender;
  onGenderChange: (g: Gender) => void;
  onNavigate: (page: PageId) => void;
}

export function MateriStemPage({
  gender,
  onGenderChange,
  onNavigate,
}: MateriStemPageProps) {
  const [topicIdx, setTopicIdx] = useState(0);
  const [heightCm, setHeightCm] = useState(165);
  const [rinseCount, setRinseCount] = useState<3 | 5 | 7>(3);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const topic = MATERIAL_TOPICS[topicIdx];

  // STEM Math calculations
  const sheetLengthCm = heightCm + 45; // +45cm for head and foot folds
  const layerCount = gender === 'laki' ? 3 : 5;
  const totalKafanMeters = ((sheetLengthCm * layerCount) / 100).toFixed(2);
  const tiesCount = 7;

  const handleNarrateTopic = () => {
    soundEngine.playTap();
    if (isSpeaking) {
      soundEngine.stopNarration();
      setIsSpeaking(false);
      return;
    }
    const text = `${topic.title}. ${topic.summary}. ${topic.keyPoints.join('. ')}`;
    const ok = soundEngine.speakText(text, 'id-ID', () => setIsSpeaking(false));
    if (ok) setIsSpeaking(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs text-slate-500">
            Halaman 06 · Materi Inti &amp; Integrasi STEM
          </span>
          <h1 className="text-3xl font-semibold text-slate-900 mt-1">
            Materi Pembelajaran Tata Cara Merawat Jenazah
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Pelajari pokok materi, dalil Al-Qur’an dan hadits, pandangan ulama secara proporsional, serta keterkaitan sains dan matematika tanpa mengubah substansi syariat.
          </p>
        </div>

        <button
          type="button"
          onClick={handleNarrateTopic}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Volume2 className="w-4 h-4 text-emerald-700" />
          <span>{isSpeaking ? 'Hentikan Narasi' : 'Dengarkan Ringkasan'}</span>
        </button>
      </div>

      {/* Topic Selector Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-xl">
        {MATERIAL_TOPICS.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              soundEngine.playTap();
              soundEngine.stopNarration();
              setIsSpeaking(false);
              setTopicIdx(idx);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              idx === topicIdx
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.number}. {t.title.replace('Tata Cara ', '').replace('Pengertian, Hukum, dan ', '')}
          </button>
        ))}
      </div>

      {/* Main Content + STEM Calculator Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Core Fiqh Material */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-mono-tabular font-semibold text-emerald-700">
              Bagian {topic.number}
            </span>
            <span>Hukum: {topic.law}</span>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-slate-900">{topic.title}</h2>
            <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
              {topic.summary}
            </p>
          </div>

          {/* Key Points */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wide">
              Ketentuan &amp; Prosedur Utama
            </h3>
            <ul className="space-y-2.5">
              {topic.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-mono-tabular text-xs font-semibold text-emerald-700 mt-1">
                    0{i + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dalil Box */}
          {topic.dalilArabic && (
            <div className="p-5 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-2.5">
              <div className="flex items-center justify-between text-xs text-emerald-800 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Dalil Pendukung</span>
                </span>
                <span>{topic.dalilSource}</span>
              </div>
              <p className="font-arabic text-xl sm:text-2xl text-slate-900 text-right">
                {topic.dalilArabic}
              </p>
              <p className="text-sm italic font-medium text-slate-800">{topic.dalilLatin}</p>
              <p className="text-xs sm:text-sm text-slate-600">
                Artinya: “{topic.dalilTranslation}”
              </p>
            </div>
          )}

          {/* Proportional Scholarly Difference */}
          {topic.scholarlyNote && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <Scale className="w-3.5 h-3.5 text-sky-700" />
                <span>Catatan Khazanah Pendapat Ulama</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {topic.scholarlyNote}
              </p>
            </div>
          )}

          {/* STEM Tie-in */}
          <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-lg space-y-1">
            <p className="text-xs font-semibold text-sky-900">{topic.stemTieIn.pillar}</p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {topic.stemTieIn.detail}
            </p>
          </div>
        </div>

        {/* Right: Interactive STEM Math & Science Calculator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-semibold text-slate-900">
                  Eksplorasi STEM: Kalkulator Kafan &amp; Siraman
                </h3>
              </div>
            </div>

            {/* Gender Control */}
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-slate-600">
                Jenis Kelamin Jenazah (Penentu Jumlah Lapisan)
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => onGenderChange('laki')}
                  className={`py-2 text-xs font-medium rounded-md cursor-pointer ${
                    gender === 'laki'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  Laki-laki (3 Lapis)
                </button>
                <button
                  type="button"
                  onClick={() => onGenderChange('perempuan')}
                  className={`py-2 text-xs font-medium rounded-md cursor-pointer ${
                    gender === 'perempuan'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  Perempuan (5 Lapis)
                </button>
              </div>
            </div>

            {/* Labeled Height Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="height-slider" className="font-medium text-slate-700">
                  Tinggi Badan Jenazah
                </label>
                <span className="font-mono-tabular font-semibold text-emerald-700">
                  {heightCm} cm
                </span>
              </div>
              <input
                id="height-slider"
                type="range"
                min={140}
                max={190}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono-tabular text-slate-400">
                <span>140 cm</span>
                <span>165 cm</span>
                <span>190 cm</span>
              </div>
            </div>

            {/* Odd Rinse Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-slate-600">
                Pilihan Hitungan Ganjil Siraman Pemandian (Sunnah)
              </span>
              <div className="grid grid-cols-3 gap-2">
                {([3, 5, 7] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setRinseCount(cnt)}
                    className={`py-2 text-xs font-mono-tabular font-semibold rounded-lg border cursor-pointer ${
                      rinseCount === cnt
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cnt}x Siraman
                  </button>
                ))}
              </div>
            </div>

            {/* Live STEM Math Output */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-[11px] text-slate-500">Panjang per Helai</p>
                <p className="text-lg font-semibold font-mono-tabular text-slate-900 mt-0.5">
                  {sheetLengthCm} cm
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">({heightCm} + 45 cm)</p>
              </div>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-[11px] text-slate-500">Estimasi Total Kain</p>
                <p className="text-lg font-semibold font-mono-tabular text-emerald-700 mt-0.5">
                  {totalKafanMeters} m
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  ({layerCount} lapis utama)
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-[11px] text-slate-500">Jumlah Tali Pengikat</p>
                <p className="text-lg font-semibold font-mono-tabular text-slate-900 mt-0.5">
                  {tiesCount} utas
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">Simpul di sisi kiri</p>
              </div>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-[11px] text-slate-500">Siklus Pemandian</p>
                <p className="text-lg font-semibold font-mono-tabular text-sky-700 mt-0.5">
                  {rinseCount} kali
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">Bilangan ganjil</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4">
            <div className="text-xs text-slate-600">
              Siap mempraktikkan langsung dalam ruang 3D interaktif?
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.stopNarration();
                soundEngine.playTap();
                onNavigate('simulasi');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Buka Simulasi 3D</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
