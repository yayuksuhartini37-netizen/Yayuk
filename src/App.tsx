import { useCallback, useState } from 'react';
import { BathingSimulator } from './components/BathingSimulator';
import { OverviewSection } from './components/OverviewSection';
import { PrayerSimulator } from './components/PrayerSimulator';
import { QuizSection } from './components/QuizSection';
import { ShroudingSimulator } from './components/ShroudingSimulator';
import { Gender, ModuleId } from './types/jenazah';

const NAV_ITEMS: { id: ModuleId; label: string }[] = [
  { id: 'pengantar', label: 'Pengantar' },
  { id: 'memandikan', label: 'Memandikan' },
  { id: 'mengafani', label: 'Mengafani' },
  { id: 'menyolatkan', label: 'Menyolatkan' },
  { id: 'evaluasi', label: 'Evaluasi' },
];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('pengantar');
  const [gender, setGender] = useState<Gender>('laki');
  const [completedModules, setCompletedModules] = useState<Record<ModuleId, boolean>>({
    pengantar: true,
    memandikan: false,
    mengafani: false,
    menyolatkan: false,
    evaluasi: false,
  });

  const handleNavigate = useCallback((mod: ModuleId) => {
    setActiveModule(mod);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const markCompleted = useCallback((mod: ModuleId) => {
    setCompletedModules((prev) => (prev[mod] ? prev : { ...prev, [mod]: true }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('pengantar')}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 rounded"
          >
            Fiqih Jenazah
          </button>

          {/* Zone 2: 5 Concise Single-Line Text Nav Links */}
          <nav
            aria-label="Navigasi Modul Pembelajaran"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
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
              onClick={() =>
                handleNavigate(activeModule === 'evaluasi' ? 'memandikan' : 'evaluasi')
              }
              className="px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              {activeModule === 'evaluasi' ? 'Buka Simulasi' : 'Uji Pemahaman'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Mobile Module Switcher (rendered inside main, non-sticky) */}
        <nav
          aria-label="Navigasi Modul Seluler"
          className="md:hidden mb-6 overflow-x-auto pb-2 border-b border-slate-200 flex items-center gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {activeModule === 'pengantar' && (
          <OverviewSection
            onNavigateModule={handleNavigate}
            completedModules={completedModules}
          />
        )}

        {activeModule === 'memandikan' && (
          <BathingSimulator
            gender={gender}
            onGenderChange={setGender}
            onCompleteStage={() => markCompleted('memandikan')}
            onGoNextModule={() => handleNavigate('mengafani')}
          />
        )}

        {activeModule === 'mengafani' && (
          <ShroudingSimulator
            gender={gender}
            onGenderChange={setGender}
            onCompleteStage={() => markCompleted('mengafani')}
            onGoNextModule={() => handleNavigate('menyolatkan')}
          />
        )}

        {activeModule === 'menyolatkan' && (
          <PrayerSimulator
            gender={gender}
            onGenderChange={setGender}
            onCompleteStage={() => markCompleted('menyolatkan')}
            onGoNextModule={() => handleNavigate('evaluasi')}
          />
        )}

        {activeModule === 'evaluasi' && <QuizSection />}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Multimedia Pembelajaran Interaktif · Tata Cara Merawat Jenazah Sesuai Syariat Islam
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('pengantar')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Pengantar
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('memandikan')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Memandikan
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('mengafani')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Mengafani
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('menyolatkan')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Menyolatkan
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('evaluasi')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Evaluasi
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
