import PropTypes from 'prop-types';

export default function FactRow({ claim, evidence, source, idx }) {
  return (
    <tr className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${idx % 2 !== 0 ? 'bg-slate-50/50' : 'bg-white'}`}>
      <td className="p-5 text-sm text-slate-800 font-semibold align-top w-1/3">
        {claim}
      </td>
      <td className="p-5 text-sm text-slate-600 align-top w-1/3">
        {evidence}
      </td>
      <td className="p-5 text-sm text-[#2563EB] align-top w-1/3 border-l-4 border-[#0F6E56] bg-[#0F6E56]/5">
        {source ? (
          <a href={source} target="_blank" rel="noopener noreferrer" className="hover:underline font-medium break-all flex items-center gap-1">
            {source}
          </a>
        ) : (
          <span className="text-slate-400 italic">No source provided</span>
        )}
      </td>
    </tr>
  );
}

FactRow.propTypes = {
  claim: PropTypes.string.isRequired,
  evidence: PropTypes.string.isRequired,
  source: PropTypes.string,
  idx: PropTypes.number.isRequired,
};
