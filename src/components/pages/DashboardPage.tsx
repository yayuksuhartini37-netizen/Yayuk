import {
  ArrowRight,
  Award,
  BookOpen,
  Box,
  Compass,
  Gamepad2,
  HeartHandshake,
  HelpCircle,
  ListChecks,
  RotateCcw,
  User,
} from 'lucide-react';
import { LearningProgress, PageId } from '../../types/mpi';
import { soundEngine } from '../../utils/soundEngine';

interface DashboardPageProps {
  progress: LearningProgress;
  onNavigate: (page: PageId) => void;
  onResetProgress: () => void;
}

export function DashboardPage({
  progress,
  onNavigate,
  onResetProgress,
}: DashboardPageProps) {
  const simsDone = Object.values(progress.completedSims).filter(Boolean).length;
  const pagesVisited = Object.values(progress.visitedPages).filter(Boolean).length;

  const cards: {
    id: PageId;
    num: string;
    title: string;
    desc: string;
    icon: typeof BookOpen;
    status: string;
  }[] = [
    {
      id: 'petunjuk',
      num: '01',
      title: 'Petunjuk Penggunaan',
      desc: 'Panduan kontrol kamera 3D, narasi audio, dan alur belajar mandiri.',
      icon: HelpCircle,
      status: progress.visitedPages.petunjuk ? 'Sudah dibaca' : 'Belum dibuka',
    },
    {
      id: 'tujuan',
      num: '02',
      title: 'Identitas & Tujuan',
      desc: 'Delapan tujuan pembelajaran dan pemetaan integrasi STEM.',
      icon: Compass,
      status: progress.visitedPages.tujuan ? 'Sudah dibaca' : 'Belum dibuka',
    },
    {
      id: 'apersepsi',
      num: '03',
      title: 'Apersepsi & Pemantik',
      desc: 'Studi kasus awal tentang kewajiban sosial Fardhu Kifayah.',
      icon: ListChecks,
      status: progress.visitedPages.apersepsi ? 'Selesai' : 'Siap dikerjakan',
    },
    {
      id: 'materi',
      num: '04',
      title: 'Materi & Kalkulator STEM',
      desc: 'Materi fikih lengkap, dalil, perbedaan ulama, dan kalkulator kain kafan.',
      icon: BookOpen,
      status: progress.visitedPages.materi ? 'Sudah dipelajari' : 'Materi Inti',
    },
    {
      id: 'simulasi',
      num: '05',
      title: 'Simulasi 3D Interaktif',
      desc: '5 aktivitas 3D: Perlengkapan, Memandikan, Mengafani, Shalat, dan Menguburkan.',
      icon: Box,
      status: `${simsDone}/5 aktivitas selesai`,
    },
    {
      id: 'game',
      num: '06',
      title: 'Game Susun Urutan',
      desc: 'Permainan rekayasa prosedur menyusun tahapan perawatan jenazah.',
      icon: Gamepad2,
      status: progress.gameBestScore > 0 ? `Skor terbaik: ${progress.gameBestScore}` : '3 Level',
    },
    {
      id: 'evaluasi',
      num: '07',
      title: 'Evaluasi Pembelajaran',
      desc: '15 soal variatif (PG, Benar-Salah, Urutan) dengan pembahasan instan.',
      icon: Award,
      status:
        progress.evalBestScore !== null
          ? `Nilai: ${progress.evalBestScore} (${progress.evalCategory})`
          : '15 Soal',
    },
    {
      id: 'refleksi',
      num: '08',
      title: 'Hasil Belajar & Refleksi',
      desc: 'Ringkasan capaian dan refleksi sikap kepedulian serta gotong royong.',
      icon: HeartHandshake,
      status: 'Ringkasan & Sikap',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Progress Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Menu Utama (Dashboard)</span>
            <span aria-hidden="true">·</span>
            <span>PAI Kelas IX SMP</span>
            <span aria-hidden="true">·</span>
            <span>MPI Berbasis STEM 3D</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">
            Alur Pembelajaran Tata Cara Merawat Jenazah
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Pilih modul di bawah secara berurutan untuk membangun pemahaman konsep, praktik simulasi 3D, penguatan logika prosedur, hingga evaluasi akhir.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-center min-w-[92px]">
            <p className="text-[11px] text-slate-500">Halaman</p>
            <p className="text-xl font-semibold font-mono-tabular text-slate-900 mt-0.5">
              {pagesVisited}/11
            </p>
          </div>
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-center min-w-[92px]">
            <p className="text-[11px] text-slate-500">Simulasi 3D</p>
            <p className="text-xl font-semibold font-mono-tabular text-emerald-700 mt-0.5">
              {simsDone}/5
            </p>
          </div>
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-center min-w-[92px]">
            <p className="text-[11px] text-slate-500">Evaluasi</p>
            <p className="text-xl font-semibold font-mono-tabular text-sky-700 mt-0.5">
              {progress.evalBestScore !== null ? progress.evalBestScore : '-'}
            </p>
          </div>
        </div>
      </div>

      {/* Module Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNavigate(card.id);
              }}
              className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 flex flex-col justify-between transition-colors cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono-tabular font-semibold text-emerald-700">
                    Menu {card.num}
                  </span>
                  <Icon className="w-4 h-4 text-sky-600 group-hover:text-emerald-700 transition-colors" />
                </div>
                <h2 className="text-base font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {card.title}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{card.status}</span>
                <ArrowRight className="w-4 h-4 text-emerald-700" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Utility Bar inside Dashboard */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => onNavigate('profil')}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <User className="w-4 h-4" />
          <span>Profil Pengembang &amp; Informasi MPI</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onResetProgress();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-rose-700 border border-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Progres Belajar Lokal</span>
        </button>
      </div>
    </div>
  );
}
