import { User, Vote } from 'lucide-react';
import { usePersona } from '../../components/persona/PersonaContext';
import { PERSONA_LABELS } from '../../lib/constants';

export default function Navbar() {
  const { activePersona } = usePersona();

  return (
    <nav className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-6 shrink-0 relative z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-[#1B3A6B] to-[#2563EB] rounded-xl flex items-center justify-center shadow-sm">
          <Vote className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <h1 className="text-[22px] font-black text-[#1B3A6B] tracking-tight">VoteSmart</h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Persona Badge */}
        <div 
          className="flex items-center gap-2 text-sm text-[#2563EB] bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors group"
          role="status"
          aria-label={`Current persona: ${PERSONA_LABELS[activePersona] || 'First-Time Voter'}`}
        >
          <User className="w-4 h-4 group-hover:scale-110 transition-transform" aria-hidden="true" />
          <span className="font-bold text-xs">{PERSONA_LABELS[activePersona] || 'First-Time Voter'}</span>
        </div>
      </div>
    </nav>
  );
}
