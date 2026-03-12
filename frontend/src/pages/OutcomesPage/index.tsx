import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAuth } from '../../context/AuthContext';
import { getOutcomes, type Outcome } from '../../services/api';
import OutcomeForm from '../../components/OutcomeForm';
import OutcomeList from '../../components/OutcomeList';

export default function OutcomesPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOutcomes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getOutcomes();
      setOutcomes(data);
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        logout();
        navigate({ to: '/login', replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load outcomes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOutcomes();
  }, []);

  const handleUnauthorized = () => {
    logout();
    navigate({ to: '/login', replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-lg font-semibold text-slate-900">WeHealthify</span>
              <span className="text-slate-400">·</span>
              <span className="text-sm text-slate-600">Outcome Tracker</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500 hidden sm:inline">{user?.username}</span>
              <button
                type="button"
                onClick={() => { logout(); navigate({ to: '/login' }); }}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-xl font-semibold text-slate-900 mb-1">Patient outcomes</h1>
          <p className="text-sm text-slate-500">Record and view outcome data for your clinic.</p>
        </div>

        <OutcomeForm onSuccess={fetchOutcomes} onUnauthorized={handleUnauthorized} />

        <OutcomeList outcomes={outcomes} loading={loading} error={error} />
      </main>
    </div>
  );
}
