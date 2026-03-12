import type { Outcome } from '../../services/api';

interface OutcomeListProps {
  outcomes: Outcome[];
  loading: boolean;
  error: string | null;
}

export default function OutcomeList({ outcomes, loading, error }: OutcomeListProps) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-sm font-semibold text-slate-800">Recent outcomes</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {loading ? 'Loading…' : error ? 'Error loading list.' : `${outcomes.length} record${outcomes.length === 1 ? '' : 's'}.`}
        </p>
      </div>

      {loading && (
        <div className="p-8 flex flex-col items-center justify-center gap-3 min-h-[200px]">
          <div className="w-8 h-8 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-sm text-slate-500">Loading outcomes…</p>
        </div>
      )}

      {!loading && error && (
        <div className="p-6">
          <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
            {error}
          </p>
        </div>
      )}

      {!loading && !error && outcomes.length === 0 && (
        <div className="p-10 text-center">
          <p className="text-sm text-slate-500">No outcomes yet.</p>
          <p className="text-xs text-slate-400 mt-1">Add one using the form above.</p>
        </div>
      )}

      {!loading && !error && outcomes.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left font-medium text-slate-600 px-5 py-3">Patient</th>
                <th className="text-left font-medium text-slate-600 px-5 py-3">Pain</th>
                <th className="text-left font-medium text-slate-600 px-5 py-3">Mobility</th>
                <th className="text-left font-medium text-slate-600 px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {outcomes.map((o) => (
                <tr key={o._id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-slate-900">{o.patientIdentifier}</td>
                  <td className="px-5 py-3.5 text-slate-700">{o.painScore}</td>
                  <td className="px-5 py-3.5 text-slate-700">{o.mobilityScore}</td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {new Date(o.dateRecorded).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
