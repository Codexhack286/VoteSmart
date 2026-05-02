import { NavLink } from 'react-router-dom';
import { Calendar, MessageSquare, CheckCircle, MapPin, Target, Sparkles } from 'lucide-react';

const navItems = [
  { path: '/timeline', label: 'Timeline', icon: Calendar, desc: 'Election stages', color: 'from-blue-500 to-indigo-500' },
  { path: '/assistant', label: 'Assistant', icon: MessageSquare, desc: 'AI chat helper', color: 'from-violet-500 to-purple-500' },
  { path: '/fact-checker', label: 'Fact Check', icon: CheckCircle, desc: 'Verify claims', color: 'from-emerald-500 to-green-500' },
  { path: '/map', label: 'Map', icon: MapPin, desc: 'Find booths', color: 'from-red-500 to-rose-500' },
  { path: '/quiz', label: 'Quiz', icon: Target, desc: 'Test knowledge', color: 'from-amber-500 to-orange-500' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0">
      <div className="p-3 flex-1 overflow-y-auto">
        <div className="space-y-2 mt-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1B3A6B] to-[#2563EB] text-white shadow-md'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                    isActive
                      ? 'bg-white/20'
                      : 'bg-gradient-to-br ' + item.color + ' shadow-sm'
                  }`}>
                    <item.icon className={`w-[18px] h-[18px] ${isActive ? 'text-white' : 'text-white'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-bold leading-tight ${isActive ? 'text-white' : 'text-slate-700 group-hover:text-slate-900'}`}>
                      {item.label}
                    </p>
                    <p className={`text-[10px] leading-tight mt-0.5 ${isActive ? 'text-white/70' : 'text-slate-400'}`}>
                      {item.desc}
                    </p>
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="p-3 border-t border-slate-100">
        <NavLink
          to="/"
          className="flex items-center gap-2 px-3 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl text-[#1B3A6B] hover:from-blue-100 hover:to-indigo-100 transition-all group"
        >
          <Sparkles className="w-4 h-4 text-[#2563EB] group-hover:animate-pulse" />
          <div>
            <p className="text-xs font-bold">Change Persona</p>
            <p className="text-[10px] text-slate-400">Customize your experience</p>
          </div>
        </NavLink>
        <p className="text-[10px] text-center text-slate-300 mt-3 font-medium">&copy; 2026 VoteSmart</p>
      </div>
    </aside>
  );
}
