import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { DashboardPage } from './components/pages/DashboardPage';
import { EvaluasiPage } from './components/pages/EvaluasiPage';
import { GameSusunPage } from './components/pages/GameSusunPage';
import {
  ApersepsiPage,
  IntroPage,
  PetunjukPage,
  ProfilPage,
  TujuanPage,
} from './components/pages/IntroAndGuides';
import { MateriStemPage } from './components/pages/MateriStemPage';
import { RefleksiPage } from './components/pages/RefleksiPage';
import { Simulasi3DPage } from './components/pages/Simulasi3DPage';
import { Gender, LearningProgress, PageId, SimActivityId } from './types/mpi';
import { soundEngine } from './utils/soundEngine';

const STORAGE_KEY = 'mpi_jenazah_stem_v1';

const DEFAULT_PROGRESS: LearningProgress = {
  visitedPages: {
    intro: true,
    petunjuk: false,
    tujuan: false,
    dashboard: false,
    apersepsi: false,
    materi: false,
    simulasi: false,
    game: false,
    evaluasi: false,
    refleksi: false,
    profil: false,
  },
  completedSims: {
    pengenalan: false,
    memandikan: false,
    mengafani: false,
    menyolatkan: false,
    menguburkan: false,
  },
  gameBestScore: 0,
  evalBestScore: null,
  evalCategory: null,
  reflectionNotes: {
    respect: '',
    socialCare: '',
    gotongRoyong: '',
  },
};

function loadInitialProgress(): LearningProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      visitedPages: { ...DEFAULT_PROGRESS.visitedPages, ...(parsed.visitedPages || {}) },
      completedSims: { ...DEFAULT_PROGRESS.completedSims, ...(parsed.completedSims || {}) },
      reflectionNotes: {
        ...DEFAULT_PROGRESS.reflectionNotes,
        ...(parsed.reflectionNotes || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

const TOP_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'materi', label: 'Materi STEM' },
  { id: 'simulasi', label: 'Simulasi 3D' },
  { id: 'game', label: 'Permainan' },
  { id: 'evaluasi', label: 'Evaluasi' },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('intro');
  const [gender, setGender] = useState<Gender>('laki');
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState<LearningProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleNavigate = useCallback((page: PageId) => {
    soundEngine.stopNarration();
    setActivePage(page);
    setProgress((prev) => ({
      ...prev,
      visitedPages: { ...prev.visitedPages, [page]: true },
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleteSim = useCallback((id: SimActivityId) => {
    setProgress((prev) => {
      if (prev.completedSims[id]) return prev;
      return {
        ...prev,
        completedSims: { ...prev.completedSims, [id]: true },
      };
    });
  }, []);

  const handleSaveGameScore = useCallback((score: number) => {
    setProgress((prev) => ({
      ...prev,
      gameBestScore: Math.max(prev.gameBestScore, score),
    }));
  }, []);

  const handleSaveEval = useCallback((score: number, category: string) => {
    setProgress((prev) => ({
      ...prev,
      evalBestScore: score,
      evalCategory: category,
    }));
  }, []);

  const handleSaveReflection = useCallback((notes: LearningProgress['reflectionNotes']) => {
    setProgress((prev) => ({
      ...prev,
      reflectionNotes: notes,
    }));
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) soundEngine.playTap();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              handleNavigate('intro');
            }}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            MPI Merawat Jenazah
          </button>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav
            aria-label="Navigasi Utama MPI"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {TOP_NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    handleNavigate(item.id);
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-emerald-800 border-emerald-700 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                handleNavigate(activePage === 'refleksi' ? 'simulasi' : 'refleksi');
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activePage === 'refleksi' ? 'Simulasi 3D' : 'Refleksi & Hasil'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
        {/* Mobile Navigation Strip (non-sticky inside main) */}
        <nav
          aria-label="Navigasi Modul Seluler"
          className="md:hidden mb-6 overflow-x-auto pb-2 border-b border-slate-200 flex items-center gap-2"
        >
          {TOP_NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === item.id
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {activePage === 'intro' && <IntroPage onNavigate={handleNavigate} />}
        {activePage === 'petunjuk' && <PetunjukPage onNavigate={handleNavigate} />}
        {activePage === 'tujuan' && <TujuanPage onNavigate={handleNavigate} />}
        {activePage === 'dashboard' && (
          <DashboardPage
            progress={progress}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}
        {activePage === 'apersepsi' && <ApersepsiPage onNavigate={handleNavigate} />}
        {activePage === 'materi' && (
          <MateriStemPage
            gender={gender}
            onGenderChange={setGender}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'simulasi' && (
          <Simulasi3DPage
            gender={gender}
            onGenderChange={setGender}
            completedSims={progress.completedSims}
            onCompleteSim={handleCompleteSim}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'game' && (
          <GameSusunPage
            bestScore={progress.gameBestScore}
            onSaveScore={handleSaveGameScore}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'evaluasi' && (
          <EvaluasiPage onSaveEvaluation={handleSaveEval} onNavigate={handleNavigate} />
        )}
        {activePage === 'refleksi' && (
          <RefleksiPage
            progress={progress}
            onSaveReflection={handleSaveReflection}
            onRestartLearning={() => {
              handleResetProgress();
              handleNavigate('intro');
            }}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'profil' && <ProfilPage onNavigate={handleNavigate} />}
      </main>

      {/* Global Sound Control Toggle */}
      <button
        type="button"
        onClick={handleToggleMute}
        title={muted ? 'Aktifkan Suara & Narasi' : 'Bisukan Suara & Narasi'}
        aria-label={muted ? 'Aktifkan Suara' : 'Bisukan Suara'}
        className="fixed bottom-4 right-4 z-40 w-11 h-11 rounded-full bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 shadow-md flex items-center justify-center cursor-pointer transition-colors"
      >
        {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Clean Minimal Footer with Quick Links to All Guide Pages */}
      <footer className="bg-white border-t border-slate-200 mt-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            MPI Berbasis STEM 3D · Tata Cara Merawat Jenazah · PAI Kelas IX SMP
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('intro')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Pembuka
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('petunjuk')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Petunjuk
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('tujuan')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Tujuan
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('apersepsi')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Apersepsi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('profil')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Profil Pengembang
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
