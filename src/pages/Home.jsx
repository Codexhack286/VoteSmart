import { useNavigate } from 'react-router-dom';
import { usePersona } from '../components/persona/PersonaContext';
import { CheckCircle, ArrowRight, Vote, BookOpen, Shield, Users } from 'lucide-react';

const personas = [
  {
    id: 'firstTime',
    title: 'First-time Voter',
    description: 'Step-by-step guidance in simple English.',
    icon: '🙋',
    gradient: 'from-blue-600 via-blue-500 to-cyan-400',
    accent: 'border-blue-400',
    badge: 'Most Popular',
  },
  {
    id: 'rural',
    title: 'Rural Voter',
    description: 'Very simple language with relatable metaphors.',
    icon: '🌾',
    gradient: 'from-emerald-600 via-green-500 to-teal-400',
    accent: 'border-emerald-400',
    badge: null,
  },
  {
    id: 'researcher',
    title: 'Policy Researcher',
    description: 'Detailed, data-driven responses with citations.',
    icon: '📊',
    gradient: 'from-violet-600 via-purple-500 to-indigo-400',
    accent: 'border-violet-400',
    badge: null,
  },
  {
    id: 'student',
    title: 'School Student',
    description: 'Fun analogies, stories, and civics facts.',
    icon: '🎒',
    gradient: 'from-amber-500 via-orange-500 to-rose-400',
    accent: 'border-amber-400',
    badge: null,
  },
];

const features = [
  { icon: Vote, title: 'Election Simulator', desc: 'Walk through the full election process interactively' },
  { icon: Shield, title: 'Fact Checker', desc: 'Verify political claims against official records' },
  { icon: BookOpen, title: 'Voter Literacy Quiz', desc: 'Test your knowledge with stage-by-stage quizzes' },
  { icon: Users, title: 'AI Assistant', desc: 'Ask anything about the Indian election process' },
];

export default function Home() {
  const { setPersona, activePersona } = usePersona();
  const navigate = useNavigate();

  const handleSelect = (id) => {
    try {
      setPersona(id);
      navigate('/assistant');
    } catch (error) {
      console.error('Failed to set persona:', error);
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/40 overflow-y-auto">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-100 rounded-full opacity-40 blur-3xl" />
        <div className="absolute -bottom-10 -left-16 w-56 h-56 bg-indigo-100 rounded-full opacity-30 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-10 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            <span className="w-2 h-2 bg-[#2563EB] rounded-full animate-pulse" />
            India's Election Education Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-[#1B3A6B] mb-5 tracking-tight leading-[1.1]">
            Your Vote.<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#0F6E56] bg-clip-text text-transparent">Your Voice.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Learn how Indian elections work, verify facts, and test your knowledge — all in one place.
          </p>
        </div>
      </div>

      {/* Feature Pills */}
      <div className="max-w-5xl mx-auto px-6 pb-10 animate-slide-up" style={{ animationDelay: '0.15s' }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl px-4 py-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B3A6B] to-[#2563EB] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <f.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1B3A6B]">{f.title}</p>
                <p className="text-[11px] text-slate-400 leading-tight">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Persona Selector */}
      <div className="max-w-5xl mx-auto px-6 pb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1B3A6B] mb-2">Choose your learning style</h2>
          <p className="text-slate-500 text-sm">Pick a persona to personalize your AI assistant experience.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelect(p.id)}
              className={`relative overflow-hidden group rounded-2xl text-left transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl border-2 ${
                activePersona === p.id
                  ? `${p.accent} shadow-lg animate-pulse-glow`
                  : 'border-slate-100/80 shadow-sm hover:border-slate-200'
              }`}
            >
              {/* Gradient top strip */}
              <div className={`h-2 bg-gradient-to-r ${p.gradient}`} />

              <div className="p-6 bg-white">
                {/* Badge */}
                {p.badge && (
                  <span className="absolute top-5 right-5 text-[10px] font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                    {p.badge}
                  </span>
                )}

                <div className="flex items-start gap-4">
                  <div className={`text-5xl animate-float drop-shadow-sm`} style={{ animationDelay: `${Math.random() * 2}s` }}>
                    {p.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#1B3A6B] mb-1 group-hover:text-[#2563EB] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{p.description}</p>
                  </div>
                </div>

                {/* Selected indicator */}
                {activePersona === p.id && (
                  <div className="mt-4 flex items-center gap-2 text-[#0F6E56] text-xs font-bold">
                    <CheckCircle className="w-4 h-4" />
                    Currently active
                  </div>
                )}

                {/* CTA on hover */}
                <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity">
                  Start chatting <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
