import { useState } from 'react';
import { createOutcome, type CreateOutcomeBody } from '../../services/api';

interface OutcomeFormProps {
  onSuccess: () => void;
  onUnauthorized: () => void;
}

export default function OutcomeForm({ onSuccess, onUnauthorized }: OutcomeFormProps) {
  const [patientIdentifier, setPatientIdentifier] = useState('');
  const [painScore, setPainScore] = useState(5);
  const [mobilityScore, setMobilityScore] = useState(5);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const body: CreateOutcomeBody = {
        patientIdentifier: patientIdentifier.trim(),
        painScore,
        mobilityScore,
      };
      await createOutcome(body);
      setPatientIdentifier('');
      setPainScore(5);
      setMobilityScore(5);
      onSuccess();
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to create outcome');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-8">
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-sm font-semibold text-slate-800">Add outcome</h2>
        <p className="text-xs text-slate-500 mt-0.5">Enter patient identifier and scores (1–10).</p>
      </div>
      <form onSubmit={handleSubmit} className="p-5">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto]">
          <div>
            <label htmlFor="patientId" className="block text-sm font-medium text-slate-700 mb-1.5">
              Patient identifier
            </label>
            <input
              id="patientId"
              type="text"
              value={patientIdentifier}
              onChange={(e) => setPatientIdentifier(e.target.value)}
              required
              placeholder="e.g. P001"
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="pain" className="block text-sm font-medium text-slate-700 mb-1.5">
              Pain score
            </label>
            <input
              id="pain"
              type="number"
              min={1}
              max={10}
              value={painScore}
              onChange={(e) => setPainScore(Number(e.target.value))}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="mobility" className="block text-sm font-medium text-slate-700 mb-1.5">
              Mobility score
            </label>
            <input
              id="mobility"
              type="number"
              min={1}
              max={10}
              value={mobilityScore}
              onChange={(e) => setMobilityScore(Number(e.target.value))}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Saving…' : 'Save outcome'}
            </button>
          </div>
        </div>
        {error && (
          <p className="mt-3 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
