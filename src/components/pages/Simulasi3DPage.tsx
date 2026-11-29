import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { SIM_ACTIVITIES, SIM_STEPS_BY_ACTIVITY } from '../../data/mpiData';
import { Gender, PageId, SimActivityId } from '../../types/mpi';
import { soundEngine } from '../../utils/soundEngine';
import { ThreeViewport } from '../three/ThreeViewport';

interface Simulasi3DPageProps {
  gender: Gender;
  onGenderChange: (g: Gender) => void;
  completedSims: Record<SimActivityId, boolean>;
  onCompleteSim: (id: SimActivityId) => void;
  onNavigate: (page: PageId) => void;
}

export function Simulasi3DPage({
  gender,
  onGenderChange,
  completedSims,
  onCompleteSim,
  onNavigate,
}: Simulasi3DPageProps) {
  const [activity, setActivity] = useState<SimActivityId>('pengenalan');
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const steps = SIM_STEPS_BY_ACTIVITY[activity];
  const currentStep = steps[stepIdx] || steps[0];
  const isLastStep = stepIdx === steps.length - 1;
  const activeActivityInfo = SIM_ACTIVITIES.find((a) => a.id === activity)!;

  useEffect(() => {
    if (isLastStep) {
      onCompleteSim(activity);
    }
  }, [isLastStep, activity, onCompleteSim]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  useEffect(() => {
    soundEngine.stopNarration();
    setIsSpeaking(false);
  }, [activity, stepIdx, gender]);

  const handleSelectActivity = (id: SimActivityId) => {
    soundEngine.playTap();
    setIsPlaying(false);
    setActivity(id);
    setStepIdx(0);
  };

  const handleSpeakStep = () => {
    soundEngine.playTap();
    if (isSpeaking) {
      soundEngine.stopNarration();
      setIsSpeaking(false);
      return;
    }
    const summary =
      gender === 'laki' ? currentStep.summaryLaki : currentStep.summaryPerempuan;
    const ok = soundEngine.speakText(
      `${currentStep.title}. ${summary}`,
      'id-ID',
      () => setIsSpeaking(false)
    );
    if (ok) setIsSpeaking(true);
  };

  return (
    <div className="space-y-6">
      {/* Header & Gender Switch */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Halaman 07 · Eksplorasi &amp; Simulasi 3D Interaktif</span>
            <span aria-hidden="true">·</span>
            <span>{activeActivityInfo.title}</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 mt-1">
            Laboratorium Simulasi 3D Merawat Jenazah
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {activeActivityInfo.subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
          <span className="text-xs text-slate-500">Kondisi Jenazah (Pengaturan Syariat)</span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onGenderChange('laki');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === 'laki'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Jenazah Laki-laki
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onGenderChange('perempuan');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

      {/* 5-Activity Selector Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-xl">
        {SIM_ACTIVITIES.map((act) => {
          const isCurrent = act.id === activity;
          const isDone = completedSims[act.id];
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => handleSelectActivity(act.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCurrent
                  ? 'bg-white text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>{act.shortTitle}</span>
              {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />}
            </button>
          );
        })}
      </div>

      {/* Two-Zone 3D Sandbox: 7 cols 3D Viewport + 5 cols Control & Concept Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <ThreeViewport
            mode="simulation"
            activity={activity}
            step={currentStep.step}
            gender={gender}
            cameraPreset={currentStep.cameraPreset}
            heightClass="h-[340px] sm:h-[420px] lg:h-[460px]"
          />

          {/* Step Playback Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => {
                  soundEngine.playTap();
                  setIsPlaying(false);
                  setStepIdx((p) => Math.max(0, p - 1));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <SkipBack className="w-3.5 h-3.5" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setIsPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Jeda</span>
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
                disabled={isLastStep}
                onClick={() => {
                  soundEngine.playTap();
                  setIsPlaying(false);
                  setStepIdx((p) => Math.min(steps.length - 1, p + 1));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Berikutnya</span>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setIsPlaying(false);
                setStepIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>

        {/* Right Zone: Step Details, Arabic Bacaan, STEM Callout, & Step Timeline */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono-tabular font-semibold text-emerald-700">
                Langkah {currentStep.step} dari {steps.length}
              </span>
              <button
                type="button"
                onClick={handleSpeakStep}
                className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 font-medium cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isSpeaking ? 'Hentikan Audio' : 'Dengarkan'}</span>
              </button>
            </div>

            <h2 className="text-xl font-semibold text-slate-900">{currentStep.title}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {gender === 'laki' ? currentStep.summaryLaki : currentStep.summaryPerempuan}
            </p>

            {currentStep.arabic && (
              <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-lg space-y-2">
                <p className="font-arabic text-xl text-slate-900 text-right">
                  {currentStep.arabic}
                </p>
                <p className="text-xs font-medium italic text-slate-800">{currentStep.latin}</p>
                <p className="text-xs text-slate-600">Artinya: “{currentStep.translation}”</p>
              </div>
            )}

            <div className="p-3.5 bg-sky-50/60 border border-sky-200 rounded-lg text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-sky-900">Kaitan STEM · </span>
              {currentStep.stemNote}
            </div>
          </div>

          {/* Step Quick Selector List */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Daftar Langkah Aktivitas</h3>
            <div className="divide-y divide-slate-100">
              {steps.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setIsPlaying(false);
                    setStepIdx(idx);
                  }}
                  className={`w-full text-left py-2.5 px-2.5 rounded-lg text-xs flex items-center gap-3 cursor-pointer ${
                    idx === stepIdx
                      ? 'bg-emerald-50 text-emerald-950 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-mono-tabular text-[11px] px-1.5 py-0.5 bg-white border border-slate-200 rounded">
                    0{s.step}
                  </span>
                  <span className="flex-1 truncate">{s.title}</span>
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const currentIndex = SIM_ACTIVITIES.findIndex((a) => a.id === activity);
                  if (currentIndex < SIM_ACTIVITIES.length - 1) {
                    handleSelectActivity(SIM_ACTIVITIES[currentIndex + 1].id);
                  } else {
                    onNavigate('game');
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg cursor-pointer"
              >
                <span>
                  {activity === 'menguburkan'
                    ? 'Lanjut ke Game Susun Urutan'
                    : 'Lanjut ke Aktivitas Berikutnya'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
