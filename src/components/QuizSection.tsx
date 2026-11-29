import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/jenazahData';

export function QuizSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const isCorrectCurrent = chosenOption === currentQuestion.correctIndex;

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((p) => p + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setIsSubmitted(false);
  };

  const totalCorrect = QUIZ_QUESTIONS.reduce(
    (acc, q) => (selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const scorePercent = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);

  if (isSubmitted) {
    const topics = ['Hukum & Adab', 'Memandikan', 'Mengafani', 'Menyolatkan'] as const;

    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-xs font-medium text-emerald-700">
                Hasil Evaluasi Pembelajaran
              </span>
              <h1 className="text-3xl font-semibold text-slate-900 mt-1">
                Ringkasan Pemahaman Fiqih Jenazah
              </h1>
            </div>
            <Award className="w-8 h-8 text-emerald-700 shrink-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Nilai Akhir</p>
              <p className="text-3xl font-semibold font-mono-tabular text-slate-900 mt-1">
                {scorePercent}
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Jawaban Benar</p>
              <p className="text-3xl font-semibold font-mono-tabular text-emerald-700 mt-1">
                {totalCorrect} / {QUIZ_QUESTIONS.length}
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Status Penguasaan</p>
              <p className="text-base font-semibold text-slate-900 mt-2">
                {scorePercent >= 80
                  ? 'Sangat Baik'
                  : scorePercent >= 60
                    ? 'Cukup Baik'
                    : 'Perlu Mengulang Materi'}
              </p>
            </div>
          </div>

          {/* Per-Topic Breakdown */}
          <div className="space-y-3 pt-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Rincian Penguasaan per Materi
            </h2>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {topics.map((topic) => {
                const topicQs = QUIZ_QUESTIONS.filter((q) => q.topic === topic);
                const topicRight = topicQs.filter(
                  (q) => selectedAnswers[q.id] === q.correctIndex
                ).length;
                return (
                  <div
                    key={topic}
                    className="flex items-center justify-between px-4 py-3 text-sm"
                  >
                    <span className="font-medium text-slate-800">{topic}</span>
                    <span className="font-mono-tabular text-slate-600">
                      {topicRight} / {topicQs.length} benar
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Anda dapat mengulang evaluasi ini untuk memperdalam pemahaman hukum dan urutan pelaksanaan.
            </p>
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Evaluasi Pemahaman</span>
            <span aria-hidden="true">·</span>
            <span>{currentQuestion.topic}</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 mt-1">
            Uji Pemahaman Tata Cara Merawat Jenazah
          </h1>
        </div>
        <span className="text-sm font-mono-tabular font-semibold text-slate-700 whitespace-nowrap shrink-0">
          Soal {currentIdx + 1} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-700 transition-all duration-200"
          style={{
            width: `${((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
          }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = chosenOption === idx;
            const isRightOption = idx === currentQuestion.correctIndex;

            let optionClasses =
              'bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-50';

            if (hasAnsweredCurrent) {
              if (isRightOption) {
                optionClasses = 'bg-emerald-50 border-emerald-600 text-emerald-950';
              } else if (isSelected && !isRightOption) {
                optionClasses = 'bg-rose-50 border-rose-500 text-rose-950';
              } else {
                optionClasses = 'bg-slate-50 border-slate-200 text-slate-500';
              }
            }

            const letter = String.fromCharCode(65 + idx);

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-3.5 ${optionClasses} ${
                  hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span className="font-mono-tabular text-xs font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 shrink-0 mt-0.5">
                  {letter}
                </span>
                <span className="text-sm sm:text-base flex-1 leading-relaxed">
                  {option}
                </span>
                {hasAnsweredCurrent && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                )}
                {hasAnsweredCurrent && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback & Explanation */}
        {hasAnsweredCurrent && (
          <div
            className={`p-5 rounded-lg border space-y-2 ${
              isCorrectCurrent
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-amber-50/70 border-amber-200'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {isCorrectCurrent ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span className="text-emerald-900">Jawaban Tepat</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-amber-800" />
                  <span className="text-amber-900">
                    Kurang Tepat · Jawaban Benar: Pilihan{' '}
                    {String.fromCharCode(65 + currentQuestion.correctIndex)}
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={handleRetake}
            className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            Mulai Ulang Kuis
          </button>

          <button
            type="button"
            disabled={!hasAnsweredCurrent}
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>
              {currentIdx < QUIZ_QUESTIONS.length - 1
                ? 'Soal Berikutnya'
                : 'Lihat Hasil Evaluasi'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
