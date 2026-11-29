import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  Layers,
  MousePointerClick,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { APERSEPSI_PROMPTS, LEARNING_OBJECTIVES, STEM_PILLARS } from '../../data/mpiData';
import { PageId } from '../../types/mpi';
import { soundEngine } from '../../utils/soundEngine';
import { ThreeViewport } from '../three/ThreeViewport';

export function IntroPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeakIntro = () => {
    soundEngine.playTap();
    if (speaking) {
      soundEngine.stopNarration();
      setSpeaking(false);
      return;
    }
    const ok = soundEngine.speakText(
      'Assalamualaikum warahmatullahi wabarakatuh. Selamat datang di Multimedia Pembelajaran Interaktif berbasis STEM Pendidikan Agama Islam Kelas 9 SMP dengan judul Tata Cara Merawat Jenazah. Mari belajar dengan khidmat, interaktif, dan penuh kepedulian.',
      'id-ID',
      () => setSpeaking(false)
    );
    if (ok) setSpeaking(true);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>PAI &amp; Budi Pekerti</span>
              <span aria-hidden="true">·</span>
              <span>Kelas IX SMP</span>
              <span aria-hidden="true">·</span>
              <span>Pendekatan STEM 3D</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.15] text-balance">
              Tata Cara Merawat Jenazah
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Media Pembelajaran Interaktif berbasis <strong>Science, Technology, Engineering, and Mathematics (STEM)</strong> dengan simulasi ruang 3D santun untuk memahami dan mempraktikkan kewajiban Fardhu Kifayah umat Islam.
            </p>

            <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-lg text-xs sm:text-sm text-emerald-950 leading-relaxed">
              Mengintegrasikan prinsip kebersihan &amp; higienitas (Science), visualisasi 3D WebGL (Technology), urutan SOP terstruktur (Engineering), serta perhitungan presisi kain dan hitungan sunnah (Mathematics).
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onNavigate('dashboard');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Masuk ke Menu Utama</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onNavigate('petunjuk');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-sky-600" />
                <span>Petunjuk Penggunaan</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleSpeakIntro}
              className="inline-flex items-center gap-2 text-xs font-medium text-sky-700 hover:text-sky-900 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{speaking ? 'Hentikan Narasi Pengantar' : 'Putar Narasi Pengantar Audio'}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ThreeViewport
            mode="intro"
            heightClass="h-[360px] sm:h-[440px] lg:h-full lg:min-h-[460px]"
          />
        </div>
      </div>
    </div>
  );
}

export function PetunjukPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const guides = [
    {
      num: '01',
      icon: Compass,
      title: 'Navigasi Alur Pembelajaran',
      desc: 'Ikuti urutan belajar dari Menu Utama: Identitas & Tujuan → Apersepsi → Materi STEM → Simulasi 3D (5 Aktivitas) → Permainan Edukatif → Evaluasi 15 Soal → Refleksi.',
    },
    {
      num: '02',
      icon: MousePointerClick,
      title: 'Kontrol Viewport 3D Interaktif',
      desc: 'Seret area 3D dengan mouse atau jari untuk memutar sudut pandang 360°, gulir untuk memperbesar/memperkecil, atau gunakan tombol sudut kamera di dock bagian bawah.',
    },
    {
      num: '03',
      icon: Volume2,
      title: 'Audio & Narasi Pembelajaran',
      desc: 'Gunakan tombol kontrol suara di pojok kanan atas untuk mengaktifkan atau membisukan efek suara serta pemutar narasi penjelasan dan pelafalan doa.',
    },
    {
      num: '04',
      icon: Layers,
      title: 'Simulasi, Game & Progres Lokal',
      desc: 'Seluruh aktivitas yang kamu selesaikan, skor permainan, hasil evaluasi, dan catatan refleksi otomatis tersimpan di perangkatmu.',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs text-slate-500">Halaman 02 · Panduan Belajar</span>
        <h1 className="text-3xl font-semibold text-slate-900 mt-1">
          Petunjuk Penggunaan MPI 3D
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Pahami cara mengoperasikan simulasi 3D, kontrol audio, dan alur evaluasi sebelum memulai pembelajaran.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((g) => {
          const Icon = g.icon;
          return (
            <div key={g.num} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono-tabular font-semibold text-emerald-700">
                  Panduan {g.num}
                </span>
                <Icon className="w-5 h-5 text-sky-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">{g.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{g.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => onNavigate('intro')}
          className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Kembali ke Pembuka
        </button>
        <button
          type="button"
          onClick={() => onNavigate('tujuan')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
        >
          <span>Lanjut ke Tujuan Pembelajaran</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function TujuanPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs text-slate-500">Halaman 03 · Identitas &amp; Capaian Belajar</span>
        <h1 className="text-3xl font-semibold text-slate-900 mt-1">
          Identitas &amp; Tujuan Pembelajaran
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-3">
            Identitas Mata Pelajaran
          </h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Mata Pelajaran</dt>
              <dd className="font-semibold text-slate-900">Pendidikan Agama Islam dan Budi Pekerti</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Jenjang / Sasaran</dt>
              <dd className="font-semibold text-slate-900">Kelas IX SMP (Usia 14–15 Tahun)</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Materi Pokok</dt>
              <dd className="font-semibold text-slate-900">Tata Cara Merawat Jenazah (Fardhu Kifayah)</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Pendekatan Pembelajaran</dt>
              <dd className="font-semibold text-emerald-700">STEM (Science, Technology, Engineering, Mathematics)</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-3">
            Delapan Tujuan Pembelajaran
          </h2>
          <ol className="space-y-2.5">
            {LEARNING_OBJECTIVES.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="font-mono-tabular text-xs font-semibold px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <span className="leading-relaxed">{obj}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* 4 STEM Pillars */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Integrasi Pendekatan STEM Tanpa Mengubah Substansi Syariat
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEM_PILLARS.map((p) => (
            <div key={p.letter} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-lg font-bold text-emerald-700">{p.letter}</span>
                <span className="text-xs text-slate-500">{p.title}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900">{p.subtitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Ke Menu Utama
        </button>
        <button
          type="button"
          onClick={() => onNavigate('apersepsi')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
        >
          <span>Lanjut ke Apersepsi</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function ApersepsiPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [selected, setSelected] = useState<Record<string, number>>({});

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs text-slate-500">Halaman 05 · Apersepsi &amp; Pertanyaan Pemantik</span>
        <h1 className="text-3xl font-semibold text-slate-900 mt-1">
          Apersepsi: Mengapa Kita Wajib Mempelajari Perawatan Jenazah?
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Jawab dua studi kasus pemantik berikut untuk menguji pemahaman awalmu sebelum masuk ke materi inti.
        </p>
      </div>

      <div className="space-y-6">
        {APERSEPSI_PROMPTS.map((item, qIdx) => {
          const chosen = selected[item.id];
          const answered = chosen !== undefined;
          return (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="text-xs font-mono-tabular font-semibold text-sky-700">
                Kasus Pemantik 0{qIdx + 1}
              </div>
              <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4 leading-relaxed">
                {item.scenario}
              </p>
              <h2 className="text-base font-semibold text-slate-900">{item.question}</h2>

              <div className="space-y-2.5">
                {item.options.map((opt, idx) => {
                  const isRight = idx === item.correctIndex;
                  const isChosen = chosen === idx;
                  let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
                  if (answered) {
                    if (isRight) cls = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                    else if (isChosen) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                    else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setSelected((p) => ({ ...p, [item.id]: idx }));
                        if (isRight) soundEngine.playCorrect();
                        else soundEngine.playWrong();
                      }}
                      className={`w-full text-left p-3.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${cls} ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{opt}</span>
                      {answered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-lg text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-emerald-900">Pemahaman Awal: </span>
                  {item.insight}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Kembali ke Menu Utama
        </button>
        <button
          type="button"
          onClick={() => onNavigate('materi')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
        >
          <span>Masuk ke Materi Pembelajaran</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function ProfilPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs text-slate-500">Halaman 11 · Informasi Pengembangan</span>
        <h1 className="text-3xl font-semibold text-slate-900 mt-1">
          Profil Pengembang &amp; Spesifikasi MPI
        </h1>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6 text-emerald-700" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              MPI Berbasis STEM · Tata Cara Merawat Jenazah
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dikembangkan untuk pembelajaran Pendidikan Agama Islam dan Budi Pekerti Kelas IX SMP guna menghadirkan pengalaman belajar yang khidmat, interaktif, dan bermakna.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-sm">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <p className="text-xs text-slate-500">Tim Pengembang</p>
            <p className="font-semibold text-slate-900 mt-1">Guru PAI SMP &amp; Pengembang MPI Edukatif</p>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <p className="text-xs text-slate-500">Teknologi Inti</p>
            <p className="font-semibold text-slate-900 mt-1">React, TypeScript, Three.js WebGL &amp; Web Audio API</p>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <p className="text-xs text-slate-500">Pendekatan Kurikulum</p>
            <p className="font-semibold text-slate-900 mt-1">STEM (Science, Technology, Engineering, Math)</p>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <p className="text-xs text-slate-500">Etika Visual</p>
            <p className="font-semibold text-slate-900 mt-1">Model 3D Santun &amp; Menjaga Kehormatan Jenazah</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Kembali ke Menu Utama</span>
          </button>
        </div>
      </div>
    </div>
  );
}
