import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EVALUATION_QUESTIONS } from '../../data/mpiData';
import { EvalQuestion, PageId } from '../../types/mpi';
import { soundEngine } from '../../utils/soundEngine';

interface EvaluasiPageProps {
  onSaveEvaluation: (score: number, category: string) => void;
  onNavigate: (page: PageId) => void;
}

type AnswerRecord = {
  isCorrect: boolean;
  userAnswerLabel: string;
  correctAnswerLabel: string;
};

function getInitialOrder(q: EvalQuestion): { id: string; text: string; correctOrder: number }[] {
  if (q.type !== 'order') return [];
  const copy = [...q.items];
  // Deterministic swap so ordering question always starts unsorted
  if (copy.length >= 2) {
    const last = copy.pop()!;
    copy.unshift(last);
  }
  return copy;
}

export function EvaluasiPage({ onSaveEvaluation, onNavigate }: EvaluasiPageProps) {
  const [idx, setIdx] = useState(0);
  const [records, setRecords] = useState<Record<string, AnswerRecord>>({});
  const [orderDraft, setOrderDraft] = useState(() =>
    getInitialOrder(EVALUATION_QUESTIONS[0])
  );
  const [finished, setFinished] = useState(false);

  const q = EVALUATION_QUESTIONS[idx];
  const record = records[q.id];
  const answered = Boolean(record);

  const goToQuestion = (nextIdx: number) => {
    setIdx(nextIdx);
    const nextQ = EVALUATION_QUESTIONS[nextIdx];
    if (nextQ.type === 'order') {
      setOrderDraft(getInitialOrder(nextQ));
    }
  };

  const handleSelectMc = (optIdx: number) => {
    if (answered || q.type !== 'mc') return;
    const isCorrect = optIdx === q.correctIndex;
    if (isCorrect) soundEngine.playCorrect();
    else soundEngine.playWrong();
    setRecords((prev) => ({
      ...prev,
      [q.id]: {
        isCorrect,
        userAnswerLabel: q.options[optIdx],
        correctAnswerLabel: q.options[q.correctIndex],
      },
    }));
  };

  const handleSelectTf = (val: boolean) => {
    if (answered || q.type !== 'tf') return;
    const isCorrect = val === q.correctBoolean;
    if (isCorrect) soundEngine.playCorrect();
    else soundEngine.playWrong();
    setRecords((prev) => ({
      ...prev,
      [q.id]: {
        isCorrect,
        userAnswerLabel: val ? 'Benar' : 'Salah',
        correctAnswerLabel: q.correctBoolean ? 'Benar' : 'Salah',
      },
    }));
  };

  const moveOrderDraft = (from: number, to: number) => {
    if (answered || to < 0 || to >= orderDraft.length) return;
    soundEngine.playTap();
    const copy = [...orderDraft];
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    setOrderDraft(copy);
  };

  const handleSubmitOrder = () => {
    if (answered || q.type !== 'order') return;
    const isCorrect = orderDraft.every((item, i) => item.correctOrder === i + 1);
    if (isCorrect) soundEngine.playCorrect();
    else soundEngine.playWrong();
    const correctSeq = [...q.items]
      .sort((a, b) => a.correctOrder - b.correctOrder)
      .map((item, i) => `${i + 1}. ${item.text}`)
      .join(' → ');
    setRecords((prev) => ({
      ...prev,
      [q.id]: {
        isCorrect,
        userAnswerLabel: orderDraft.map((item, i) => `${i + 1}. ${item.text}`).join(' → '),
        correctAnswerLabel: correctSeq,
      },
    }));
  };

  const handleFinish = () => {
    const totalCorrect = EVALUATION_QUESTIONS.filter((item) => records[item.id]?.isCorrect).length;
    const finalScore = Math.round((totalCorrect / EVALUATION_QUESTIONS.length) * 100);
    const category =
      finalScore >= 86
        ? 'Sangat Baik'
        : finalScore >= 71
          ? 'Baik'
          : finalScore >= 56
            ? 'Cukup'
            : 'Perlu Bimbingan';
    onSaveEvaluation(finalScore, category);
    soundEngine.playCelebration();
    setFinished(true);
  };

  const handleRetake = () => {
    soundEngine.playTap();
    setRecords({});
    setFinished(false);
    goToQuestion(0);
  };

  if (finished) {
    const totalCorrect = EVALUATION_QUESTIONS.filter((item) => records[item.id]?.isCorrect).length;
    const finalScore = Math.round((totalCorrect / EVALUATION_QUESTIONS.length) * 100);
    const category =
      finalScore >= 86
        ? 'Sangat Baik'
        : finalScore >= 71
          ? 'Baik'
          : finalScore >= 56
            ? 'Cukup'
            : 'Perlu Bimbingan';

    const missedQuestions = EVALUATION_QUESTIONS.filter((item) => !records[item.id]?.isCorrect);
    const topicsToReview = Array.from(new Set(missedQuestions.map((m) => m.topic)));

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-xs font-medium text-emerald-700">
                Hasil Evaluasi Akhir (15 Soal)
              </span>
              <h1 className="text-3xl font-semibold text-slate-900 mt-1">
                Laporan Hasil Belajar Siswa
              </h1>
            </div>
            <Award className="w-8 h-8 text-emerald-700 shrink-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Nilai Akhir</p>
              <p className="text-3xl font-semibold font-mono-tabular text-slate-900 mt-1">
                {finalScore}
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Jawaban Benar</p>
              <p className="text-3xl font-semibold font-mono-tabular text-emerald-700 mt-1">
                {totalCorrect} / {EVALUATION_QUESTIONS.length}
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Kategori Hasil Belajar</p>
              <p className="text-xl font-semibold text-sky-700 mt-1.5">{category}</p>
            </div>
          </div>

          {/* Review Recommendations */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Rekomendasi Materi yang Perlu Dipelajari Kembali
            </h2>
            {topicsToReview.length === 0 ? (
              <p className="text-sm text-emerald-800">
                Luar biasa! Kamu menjawab seluruh 15 soal dengan benar. Lanjutkan ke halaman Refleksi untuk menuliskan komitmen sikapmu.
              </p>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-slate-700">
                  Berdasarkan jawabanmu, disarankan meninjau ulang materi pada topik berikut:{' '}
                  <strong>{topicsToReview.join(', ')}</strong>.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('materi')}
                    className="px-3.5 py-2 text-xs font-medium bg-white border border-slate-200 hover:border-emerald-600 rounded-lg cursor-pointer"
                  >
                    Buka Materi &amp; Dalil
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('simulasi')}
                    className="px-3.5 py-2 text-xs font-medium bg-white border border-slate-200 hover:border-emerald-600 rounded-lg cursor-pointer"
                  >
                    Ulangi Simulasi 3D
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Transparent Answer Key & Pembahasan */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Kunci Jawaban &amp; Pembahasan Setiap Soal
            </h2>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
              {EVALUATION_QUESTIONS.map((item, i) => {
                const rec = records[item.id];
                return (
                  <div key={item.id} className="p-4 space-y-1.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular font-semibold text-slate-700">
                        Soal {i + 1} · {item.topic}
                      </span>
                      <span
                        className={`font-semibold ${
                          rec?.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {rec?.isCorrect ? 'Benar' : 'Salah'}
                      </span>
                    </div>
                    <p className="font-medium text-slate-900">{item.question}</p>
                    <p className="text-xs text-slate-600">
                      <strong>Kunci:</strong> {rec?.correctAnswerLabel}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Pembahasan:</strong> {item.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Evaluasi</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('refleksi')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
            >
              <span>Lanjut ke Refleksi Belajar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const questionTypeLabel =
    q.type === 'mc'
      ? 'Pilihan Ganda'
      : q.type === 'tf'
        ? 'Benar atau Salah'
        : 'Mengurutkan Tahapan';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Halaman 09 · Aktivitas 7 · Evaluasi Pembelajaran</span>
            <span aria-hidden="true">·</span>
            <span>{questionTypeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{q.topic}</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 mt-1">
            Evaluasi Pemahaman (15 Soal)
          </h1>
        </div>
        <span className="text-sm font-mono-tabular font-semibold text-slate-700 whitespace-nowrap shrink-0">
          Soal {idx + 1} / {EVALUATION_QUESTIONS.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-700 transition-all duration-200"
          style={{
            width: `${((idx + (answered ? 1 : 0)) / EVALUATION_QUESTIONS.length) * 100}%`,
          }}
        />
      </div>

      {/* Active Question Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
          {q.question}
        </h2>

        {/* Type 1: Multiple Choice */}
        {q.type === 'mc' && (
          <div className="space-y-3">
            {q.options.map((opt, optIdx) => {
              const isRight = optIdx === q.correctIndex;
              const isSelected = record?.userAnswerLabel === opt;
              let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
              if (answered) {
                if (isRight) cls = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                else if (isSelected) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                else cls = 'bg-slate-50 border-slate-200 text-slate-500';
              }
              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectMc(optIdx)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-3 ${cls} ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className="font-mono-tabular text-xs font-semibold px-2 py-0.5 bg-white border border-slate-200 rounded shrink-0 mt-0.5">
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="text-sm sm:text-base flex-1">{opt}</span>
                  {answered && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />}
                  {answered && isSelected && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Type 2: True / False */}
        {q.type === 'tf' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { val: true, label: 'BENAR' },
              { val: false, label: 'SALAH' },
            ].map((choice) => {
              const isRight = choice.val === q.correctBoolean;
              const isSelected = record?.userAnswerLabel === (choice.val ? 'Benar' : 'Salah');
              let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
              if (answered) {
                if (isRight) cls = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                else if (isSelected) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                else cls = 'bg-slate-50 border-slate-200 text-slate-500';
              }
              return (
                <button
                  key={choice.label}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectTf(choice.val)}
                  className={`p-5 rounded-xl border text-center font-semibold text-base transition-colors ${cls} ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  {choice.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Type 3: Ordering Question */}
        {q.type === 'order' && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              {orderDraft.map((item, oIdx) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <span className="font-mono-tabular text-xs font-semibold px-2 py-0.5 bg-white border border-slate-200 rounded">
                    0{oIdx + 1}
                  </span>
                  <span className="text-sm flex-1 text-slate-800">{item.text}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={answered || oIdx === 0}
                      onClick={() => moveOrderDraft(oIdx, oIdx - 1)}
                      className="p-1.5 bg-white border border-slate-200 rounded hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={answered || oIdx === orderDraft.length - 1}
                      onClick={() => moveOrderDraft(oIdx, oIdx + 1)}
                      className="p-1.5 bg-white border border-slate-200 rounded hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {!answered && (
              <button
                type="button"
                onClick={handleSubmitOrder}
                className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white text-xs font-medium rounded-lg cursor-pointer"
              >
                Kunci Jawaban Urutan
              </button>
            )}
          </div>
        )}

        {/* Instant Feedback & Pembahasan */}
        {answered && (
          <div
            className={`p-5 rounded-lg border space-y-2 ${
              record.isCorrect
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-amber-50/70 border-amber-200'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {record.isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span className="text-emerald-900">Jawaban Tepat</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-amber-800" />
                  <span className="text-amber-900">
                    Kurang Tepat · Kunci: {record.correctAnswerLabel}
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{q.explanation}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={handleRetake}
            className="text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Mulai Ulang Evaluasi
          </button>

          {idx < EVALUATION_QUESTIONS.length - 1 ? (
            <button
              type="button"
              disabled={!answered}
              onClick={() => goToQuestion(idx + 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-medium rounded-lg cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Soal Berikutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!answered}
              onClick={handleFinish}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-medium rounded-lg cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Lihat Nilai &amp; Pembahasan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
