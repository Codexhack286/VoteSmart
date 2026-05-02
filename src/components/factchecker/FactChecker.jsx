import { useState } from 'react';
import useGroundedSearch from '../../hooks/useGroundedSearch';
import FactRow from './FactRow';
import { Search, AlertCircle, Loader2 } from 'lucide-react';

export default function FactChecker() {
  const [query, setQuery] = useState('');
  const { results, isLoading, error, searchFact, clearResults } = useGroundedSearch();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    await searchFact(query);
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8 bg-white rounded-2xl shadow-md border border-slate-100">
      <div className="mb-8 text-center">
        <h2 className="text-[28px] md:text-3xl font-extrabold text-[#1B3A6B] mb-2">Candidate Neutral Fact Checker</h2>
        <p className="text-slate-500">Search for political claims or candidate information to verify them against ECI records and public data.</p>
      </div>

      <form onSubmit={handleSearch} className="relative w-full mb-8">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a candidate name or political claim..."
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent shadow-sm text-slate-800 bg-slate-50"
            disabled={isLoading}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        </div>
        <div className="mt-4 flex justify-center gap-4">
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="px-8 py-3 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px]"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Verify Claim"}
          </button>
          
          {results.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                clearResults();
              }}
              className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors border border-slate-200"
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 shadow-sm">
          <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          <p className="text-red-700 text-sm font-medium">{error}</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#1B3A6B] border-b border-[#1B3A6B]">
                <th className="p-4 font-bold text-white w-1/3">Claim</th>
                <th className="p-4 font-bold text-white w-1/3">What records show</th>
                <th className="p-4 font-bold text-white w-1/3">Source URL</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {results.map((row, idx) => (
                <FactRow 
                  key={idx}
                  claim={row.claim}
                  evidence={row.evidence}
                  source={row.source}
                  idx={idx}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {!isLoading && !error && results.length === 0 && query && (
        <div className="text-center py-10 text-slate-500 italic border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">
          No results to display. Enter a claim and click Verify.
        </div>
      )}
    </div>
  );
}
