import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { SEQUENCE_GAME_LEVELS } from '../../data/mpiData';
import { PageId } from '../../types/mpi';
import { soundEngine } from '../../utils/soundEngine';

interface GameSusunPageProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
  onNavigate: (page: PageId) => void;
}

function shuffleItems<T extends { id: string; correctOrder: number }>(arr: T[]): T[] {
  const copy = [...arr];
  // Deterministic non-trivial shuffle so it's never initially solved
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  const alreadySorted = copy.every((item, idx) => item.correctOrder === idx + 1);
  if (alreadySorted && copy.length > 1) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export function GameSusunPage({
  bestScore,
  onSaveScore,
  onNavigate,
}: GameSusunPageProps) {
  const [levelIdx, setLevelIdx] = useState(0);
  const currentLevel = SEQUENCE_GAME_LEVELS[levelIdx];

  const [orderedItems, setOrderedItems] = useState(() =>
    shuffleItems(SEQUENCE_GAME_LEVELS[0].items)
  );
  const [checkedResult, setCheckedResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  const loadLevel = (idx: number) => {
    setLevelIdx(idx);
    setOrderedItems(shuffleItems(SEQUENCE_GAME_LEVELS[idx].items));
    setCheckedResult('idle');
  };

  const moveItem = (fromIdx: number, toIdx: number) => {
    if (checkedResult === 'correct') return;
    if (toIdx < 0 || toIdx >= orderedItems.length) return;
    soundEngine.playTap();
    const next = [...orderedItems];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setOrderedItems(next);
    setCheckedResult('idle');
  };

  const correctPositionsCount = useMemo(() => {
    return orderedItems.filter((item, idx) => item.correctOrder === idx + 1).length;
  }, [orderedItems]);

  const handleCheck = () => {
    const allCorrect = correctPositionsCount === orderedItems.length;
    if (allCorrect) {
      soundEngine.playCorrect();
      setCheckedResult('correct');
      const earned = 100;
      const newTotal = score + earned;
      setScore(newTotal);
      onSaveScore(newTotal);
    } else {
      soundEngine.playWrong();
      setCheckedResult('wrong');
    }
  };

  const handleResetAll = () => {
    soundEngine.playTap();
    setScore(0);
    loadLevel(0);
  };

  const isLastLevel = levelIdx === SEQUENCE_GAME_LEVELS.length - 1;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs text-slate-500">
            Halaman 08 · Aktivitas 6 · Permainan Edukatif (Engineering SOP)
          </span>
          <h1 className="text-3xl font-semibold text-slate-900 mt-1">
            Game Susun Urutan Prosedur Jenazah
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Seret kartu (drag-and-drop) atau gunakan tombol panah untuk mengurutkan tahapan dari awal hingga akhir secara tepat.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono-tabular shrink-0">
          <span className="text-slate-600">
            Skor Sesi: <strong className="text-emerald-700">{score}</strong>
          </span>
          <span className="text-slate-600">
            Rekor Terbaik: <strong className="text-sky-700">{Math.max(bestScore, score)}</strong>
          </span>
        </div>
      </div>

      {/* Level Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-xl">
        {SEQUENCE_GAME_LEVELS.map((lvl, idx) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => {
              soundEngine.playTap();
              loadLevel(idx);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              idx === levelIdx
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lvl.title.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Game Board */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-slate-900">{currentLevel.title}</h2>
          <span className="text-xs font-mono-tabular text-slate-500">
            Level {levelIdx + 1}/{SEQUENCE_GAME_LEVELS.length}
          </span>
        </div>

        <div className="space-y-3">
          {orderedItems.map((item, idx) => {
            const isSlotRight = checkedResult !== 'idle' && item.correctOrder === idx + 1;
            const isSlotWrong = checkedResult === 'wrong' && item.correctOrder !== idx + 1;
            return (
              <div
                key={item.id}
                draggable={checkedResult !== 'correct'}
                onDragStart={() => setDraggedIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedIdx !== null && draggedIdx !== idx) {
                    moveItem(draggedIdx, idx);
                  }
                  setDraggedIdx(null);
                }}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
                  isSlotRight
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                    : isSlotWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-950'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
                }`}
              >
                <GripVertical className="w-4 h-4 text-slate-400 shrink-0 cursor-grab hidden sm:block" />
                <span className="font-mono-tabular text-xs font-semibold px-2.5 py-1 bg-white border border-slate-200 rounded-md shrink-0">
                  Urutan {idx + 1}
                </span>
                <p className="text-sm font-medium flex-1 leading-snug">{item.text}</p>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Naikkan urutan"
                    disabled={idx === 0 || checkedResult === 'correct'}
                    onClick={() => moveItem(idx, idx - 1)}
                    className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Turunkan urutan"
                    disabled={idx === orderedItems.length - 1 || checkedResult === 'correct'}
                    onClick={() => moveItem(idx, idx + 1)}
                    className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {checkedResult !== 'idle' && (
          <div
            className={`p-4 rounded-lg border space-y-1.5 ${
              checkedResult === 'correct'
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {checkedResult === 'correct' ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span className="text-emerald-900">
                    Susunan Tepat! +100 Poin Prosedur
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-amber-800" />
                  <span className="text-amber-900">
                    Masih ada urutan yang tertukar ({correctPositionsCount} dari{' '}
                    {orderedItems.length} posisi sudah benar). Silakan perbaiki kartu berwarna merah.
                  </span>
                </>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {currentLevel.stemEngineeringNote}
            </p>
          </div>
        )}

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Acak &amp; Ulangi</span>
          </button>

          <div className="flex items-center gap-3">
            {checkedResult !== 'correct' ? (
              <button
                type="button"
                onClick={handleCheck}
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
              >
                Periksa Urutan
              </button>
            ) : !isLastLevel ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  loadLevel(levelIdx + 1);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
              >
                <span>Lanjut ke Level {levelIdx + 2}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onNavigate('evaluasi');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg cursor-pointer"
              >
                <span>Lanjut ke Evaluasi (15 Soal)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
