import { useState } from 'react';
import { CheckCircle2, HeartHandshake, RotateCcw } from 'lucide-react';
import { LearningProgress, PageId } from '../../types/mpi';
import { soundEngine } from '../../utils/soundEngine';

interface RefleksiPageProps {
  progress: LearningProgress;
  onSaveReflection: (notes: LearningProgress['reflectionNotes']) => void;
  onRestartLearning: () => void;
  onNavigate: (page: PageId) => void;
}

export function RefleksiPage({
  progress,
  onSaveReflection,
  onRestartLearning,
  onNavigate,
}: RefleksiPageProps) {
  const [notes, setNotes] = useState(progress.reflectionNotes);
  const [savedNotice, setSavedNotice] = useState(false);

  const simsCompleted = Object.values(progress.completedSims).filter(Boolean).length;

  const handleSave = () => {
    soundEngine.playCorrect();
    onSaveReflection(notes);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <span className="text-xs text-slate-500">
          Halaman 10 · Hasil Belajar &amp; Refleksi Sikap
        </span>
        <h1 className="text-3xl font-semibold text-slate-900 mt-1">
          Hasil Belajar &amp; Refleksi Nilai Kehidupan
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Tinjau pencapaian belajarmu dan tuliskan komitmen perilaku sosial sebagai wujud keimanan dan kepedulian terhadap sesama.
        </p>
      </div>

      {/* Achievement Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Simulasi 3D Selesai</p>
          <p className="text-2xl font-semibold font-mono-tabular text-emerald-700 mt-1">
            {simsCompleted} / 5 Aktivitas
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Skor Game Susun Urutan</p>
          <p className="text-2xl font-semibold font-mono-tabular text-sky-700 mt-1">
            {progress.gameBestScore} Poin
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Nilai Evaluasi Akhir</p>
          <p className="text-2xl font-semibold font-mono-tabular text-slate-900 mt-1">
            {progress.evalBestScore !== null
              ? `${progress.evalBestScore} (${progress.evalCategory})`
              : 'Belum dikerjakan'}
          </p>
        </div>
      </div>

      {/* Reflection Prompts */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
          <HeartHandshake className="w-5 h-5 text-emerald-700" />
          <h2 className="text-lg font-semibold text-slate-900">
            Jurnal Refleksi Akhlak &amp; Kepedulian Sosial
          </h2>
        </div>

        <div className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="ref-respect" className="block text-sm font-medium text-slate-800">
              1. Mengapa menghormati sesama manusia hingga akhir hayatnya (termasuk menjaga aib dan auratnya) sangat ditekankan dalam Islam?
            </label>
            <textarea
              id="ref-respect"
              rows={2}
              value={notes.respect}
              onChange={(e) => setNotes((p) => ({ ...p, respect: e.target.value }))}
              placeholder="Tuliskan pendapat dan pemahamanmu di sini..."
              className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ref-care" className="block text-sm font-medium text-slate-800">
              2. Bagaimana bentuk kepedulian sosial (takziyah) yang santun ketika ada tetangga atau teman yang mengalami musibah kematian?
            </label>
            <textarea
              id="ref-care"
              rows={2}
              value={notes.socialCare}
              onChange={(e) => setNotes((p) => ({ ...p, socialCare: e.target.value }))}
              placeholder="Contoh: mendoakan keluarga, menjaga lisan, membantu kebutuhan..."
              className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ref-gotong" className="block text-sm font-medium text-slate-800">
              3. Apa komitmen tanggung jawab dan gotong royong yang siap kamu lakukan jika masyarakat membutuhkan bantuan dalam mengurus jenazah?
            </label>
            <textarea
              id="ref-gotong"
              rows={2}
              value={notes.gotongRoyong}
              onChange={(e) => setNotes((p) => ({ ...p, gotongRoyong: e.target.value }))}
              placeholder="Tuliskan rencana tindakan nyatamu..."
              className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg cursor-pointer"
            >
              Simpan Catatan Refleksi
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                <span>Tersimpan di perangkat</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Ke Menu Utama
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onRestartLearning();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Pembelajaran</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
