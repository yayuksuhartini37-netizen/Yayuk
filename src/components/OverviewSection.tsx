import { useState } from 'react';
import { ArrowRight, CheckSquare, RotateCcw, Square } from 'lucide-react';
import {
  IMAGES,
  OBLIGATIONS_OVERVIEW,
  PREPARATION_CHECKLIST,
} from '../data/jenazahData';
import { ModuleId } from '../types/jenazah';
import { ResilientImage } from './ResilientImage';

interface OverviewSectionProps {
  onNavigateModule: (module: ModuleId) => void;
  completedModules: Record<ModuleId, boolean>;
}

export function OverviewSection({
  onNavigateModule,
  completedModules,
}: OverviewSectionProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [filterCategory, setFilterCategory] = useState<'semua' | 'memandikan' | 'mengafani'>('semua');

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  const filteredChecklist = PREPARATION_CHECKLIST.filter((item) => {
    if (filterCategory === 'semua') return true;
    return item.category === filterCategory || item.category === 'umum';
  });

  const checkedCount = PREPARATION_CHECKLIST.filter((i) => checkedItems[i.id]).length;

  return (
    <div className="space-y-14">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Pendidikan Agama Islam</span>
              <span aria-hidden="true">·</span>
              <span>Fiqih Pengurusan Jenazah</span>
              <span aria-hidden="true">·</span>
              <span>Hukum: Fardhu Kifayah</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-slate-900 leading-[1.15] text-balance">
              Tata Cara Merawat Jenazah Sesuai Syariat Islam
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Media pembelajaran interaktif untuk mempelajari urutan lengkap pengurusan jenazah muslim—mulai dari persiapan perlengkapan, simulasi memandikan, menyusun lapisan kain kafan, hingga praktik bacaan dan posisi shalat jenazah.
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-slate-200 space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateModule('memandikan')}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 cursor-pointer"
              >
                <span>Mulai Simulasi Memandikan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#daftar-perlengkapan"
                className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              >
                Cek Daftar Perlengkapan
              </a>
            </div>

            <div className="text-xs text-slate-500 leading-relaxed">
              Landasan Syariat: Mengurus jenazah muslim merupakan kewajiban kolektif (<span className="font-medium text-slate-700">Fardhu Kifayah</span>) yang mencakup memandikan, mengafani, menyolatkan, dan menguburkan.
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-200 min-h-[280px] lg:min-h-[380px]">
          <ResilientImage
            src={IMAGES.hero}
            alt="Suasana tenang serambi masjid dengan cahaya pagi dan arsitektur geometris Islam"
            className="w-full h-full lg:h-full object-cover"
            fallbackTitle="Pendidikan Fiqih Pengurusan Jenazah"
            fallbackSubtitle="Panduan visual dan simulasi interaktif sesuai tuntunan Al-Qur'an dan Sunnah"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6 sm:p-8 text-white">
            <p className="text-xs text-slate-200 mb-1.5 font-medium">
              Sabda Rasulullah SAW · HR. Bukhari &amp; Muslim
            </p>
            <p className="text-sm sm:text-base font-medium leading-snug text-white max-w-lg">
              “Segerakanlah pengurusan jenazah. Jika ia orang shalih, maka kalian mempercepatnya menuju kebaikan.”
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Obligations Strip */}
      <section aria-labelledby="empat-kewajiban-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 id="empat-kewajiban-heading" className="text-2xl font-semibold text-slate-900">
              Empat Kewajiban Terhadap Jenazah
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Klik salah satu modul di bawah untuk langsung membuka simulasi langkah demi langkah.
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono-tabular whitespace-nowrap shrink-0">
            Progres: {Object.values(completedModules).filter(Boolean).length} / 3 Simulasi Selesai
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OBLIGATIONS_OVERVIEW.map((item) => {
            const isInteractive = item.id !== 'pengantar';
            const isDone = completedModules[item.id];
            return (
              <div
                key={item.number}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                    <span className="font-mono-tabular font-medium text-slate-700">
                      Tahap {item.number}
                    </span>
                    <span className={isDone ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                      {isDone ? 'Selesai Dipelajari' : item.law}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100">
                  {isInteractive ? (
                    <button
                      type="button"
                      onClick={() => onNavigateModule(item.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                    >
                      <span>Buka Simulasi</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">
                      Dilanjutkan ke pemakaman (liang lahat menghadap kiblat)
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Preparation Checklist + Visual Guides */}
      <section
        id="daftar-perlengkapan"
        aria-labelledby="persiapan-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <h2 id="persiapan-heading" className="text-2xl font-semibold text-slate-900">
                Persiapan Perlengkapan Merawat Jenazah
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Tandai perlengkapan yang telah disiapkan sebelum memulai proses pemandian dan pengafanan.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono-tabular text-slate-600">
                {checkedCount} / {PREPARATION_CHECKLIST.length} siap
              </span>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'semua', label: 'Semua Perlengkapan' },
                  { id: 'memandikan', label: 'Alat Memandikan' },
                  { id: 'mengafani', label: 'Bahan Mengafani' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterCategory(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterCategory === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Checklist Rows */}
          <div className="divide-y divide-slate-100">
            {filteredChecklist.map((item) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left py-4 first:pt-1 last:pb-1 flex items-start gap-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 rounded-lg"
                >
                  <div className="mt-0.5 shrink-0 text-emerald-700">
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 group-hover:text-slate-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          isChecked ? 'text-emerald-800 line-through' : 'text-slate-900'
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {item.quantityNote}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {item.purpose}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Media Reference Column */}
        <div className="lg:col-span-5 space-y-6">
          <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <ResilientImage
                src={IMAGES.alatMemandikan}
                alt="Ilustrasi perlengkapan memandikan jenazah: kendi air, daun bidara, sabun putih, kapur barus, dan handuk bersih"
                className="w-full h-full object-cover"
                fallbackTitle="Perlengkapan Pemandian Jenazah"
                fallbackSubtitle="Air bersih, daun bidara, sabun lembut, kapur barus, dan handuk kering"
              />
            </div>
            <figcaption className="p-5 border-t border-slate-200">
              <p className="text-xs text-slate-500 mb-1">
                Referensi Visual · Persiapan Mandi
              </p>
              <p className="text-sm font-medium text-slate-900">
                Perlengkapan utama pemandian: air mutlak, daun bidara (sidr), sabun lembut, kapur barus (kafur), dan handuk kering.
              </p>
            </figcaption>
          </figure>

          <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <ResilientImage
                src={IMAGES.kainKafan}
                alt="Ilustrasi kain kafan putih terlipat rapi, tujuh tali pengikat, kapas, dan minyak wangi non-alkohol"
                className="w-full h-full object-cover"
                fallbackTitle="Perlengkapan Kain Kafan"
                fallbackSubtitle="Kain putih bersih, 7 tali pengikat, kapas, dan wewangian"
              />
            </div>
            <figcaption className="p-5 border-t border-slate-200">
              <p className="text-xs text-slate-500 mb-1">
                Referensi Visual · Persiapan Kafan
              </p>
              <p className="text-sm font-medium text-slate-900">
                Kain kafan putih bersih, tujuh utas tali pengikat, kapas lembut, dan wewangian non-alkohol (hanuth).
              </p>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
