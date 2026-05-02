import { useState } from 'react';
import QuizModal from '../components/quiz/QuizModal';
import quizData from '../lib/quizData';
import { Target, Trophy, Zap } from 'lucide-react';

const STAGE_META = {
  registration: { icon: '📝', gradient: 'from-blue-500 to-indigo-500', desc: 'Voter enrollment process' },
  nomination: { icon: '🏅', gradient: 'from-amber-500 to-orange-500', desc: 'Candidate filing & scrutiny' },
  campaigning: { icon: '📣', gradient: 'from-emerald-500 to-green-500', desc: 'MCC & public outreach' },
  polling: { icon: '🗳️', gradient: 'from-red-500 to-rose-500', desc: 'Voting day procedures' },
  counting: { icon: '🔢', gradient: 'from-violet-500 to-purple-500', desc: 'EVM tallying & VVPAT' },
  results: { icon: '🏆', gradient: 'from-cyan-500 to-teal-500', desc: 'Government formation' },
};

export default function QuizPage() {
  const [activeStage, setActiveStage] = useState(null);
  const [completedQuizzes, setCompletedQuizzes] = useState([]);

  const handleClose = () => {
    if (activeStage) {
      setCompletedQuizzes(prev => [...new Set([...prev, activeStage.id])]);
    }
    setActiveStage(null);
  };

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto min-h-full">
      {!activeStage ? (
        <div className="animate-fade-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
              <Zap className="w-3 h-3" />
              Test Your Knowledge
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-[#1B3A6B] mb-2">Voter Literacy Quiz</h1>
            <p className="text-slate-500 max-w-lg mx-auto">
              Pick an election stage and answer 3 questions to test your understanding of India's democratic process.
            </p>
          </div>

          {/* Progress Summary */}
          <div className="flex items-center justify-center gap-6 mb-8 bg-white rounded-2xl shadow-sm border border-slate-100 py-4 px-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-bold text-slate-700">{completedQuizzes.length} / 6</span>
              <span className="text-xs text-slate-400">stages completed</span>
            </div>
            <div className="h-2 flex-1 max-w-xs bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
                style={{ width: `${(completedQuizzes.length / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* Stage Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizData.map((stage) => {
              const m = STAGE_META[stage.id];
              const isDone = completedQuizzes.includes(stage.id);
              return (
                <button
                  key={stage.id}
                  id={`quiz-stage-tile-${stage.id}`}
                  onClick={() => setActiveStage(stage)}
                  className="group relative bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left"
                >
                  {/* Gradient header */}
                  <div className={`h-3 bg-gradient-to-r ${m.gradient}`} />
                  {isDone && (
                    <div className="absolute top-5 right-4 bg-green-100 text-green-700 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                      ✓ Done
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${m.gradient} rounded-xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                        {m.icon}
                      </div>
                      <div>
                        <p className="font-bold text-[#1B3A6B] text-base group-hover:text-[#2563EB] transition-colors">{stage.title}</p>
                        <p className="text-[11px] text-slate-400">{m.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                        <Target className="w-3 h-3" /> 3 questions
                      </span>
                      <span className="text-xs font-bold text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity">
                        Start →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto animate-slide-up">
          <QuizModal
            stage={activeStage}
            onClose={handleClose}
          />
        </div>
      )}
    </div>
  );
}
