import { useState } from 'react';
import PropTypes from 'prop-types';

const TOTAL_QUESTIONS = 3;

export default function QuizModal({ stage, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);       // index of chosen option
  const [confirmed, setConfirmed] = useState(false);    // answer locked in
  const [answers, setAnswers] = useState([]);            // [{chosen, correct}]
  const [phase, setPhase] = useState('quiz');            // 'quiz' | 'result'

  const currentQ = stage.quiz[currentIndex];
  const totalScore = answers.filter((a) => a.chosen === a.correct).length;

  // ── Select an option before confirming ────────────────────────────────────
  const handleSelect = (optionIdx) => {
    if (confirmed) return;
    setSelected(optionIdx);
  };

  // ── Confirm answer and reveal explanation ─────────────────────────────────
  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
  };

  // ── Advance to next question or finish ────────────────────────────────────
  const handleNext = () => {
    const newAnswers = [
      ...answers,
      { chosen: selected, correct: currentQ.correctIndex },
    ];
    setAnswers(newAnswers);

    if (currentIndex + 1 < TOTAL_QUESTIONS) {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setConfirmed(false);
    } else {
      setPhase('result');
    }
  };

  // ── Option styling helpers ─────────────────────────────────────────────────
  const getOptionClass = (idx) => {
    const base =
      'w-full text-left px-5 py-4 rounded-xl border-2 text-sm font-semibold transition-all duration-200 focus:outline-none';

    if (!confirmed) {
      if (selected === idx)
        return `${base} border-[#2563EB] bg-blue-50 text-[#1B3A6B]`;
      return `${base} border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50/30 cursor-pointer`;
    }

    // After confirming
    if (idx === currentQ.correctIndex)
      return `${base} border-[#0F6E56] bg-green-50 text-green-800 shadow-sm`;
    if (idx === selected && selected !== currentQ.correctIndex)
      return `${base} border-red-400 bg-red-50 text-red-800`;
    return `${base} border-slate-200 bg-white text-slate-400 opacity-60`;
  };

  const scoreMeta = () => {
    const pct = (totalScore / TOTAL_QUESTIONS) * 100;
    if (pct === 100) return { emoji: '🏆', label: 'Perfect!', color: 'text-[#0F6E56]' };
    if (pct >= 66) return { emoji: '👍', label: 'Good job!', color: 'text-[#2563EB]' };
    if (pct >= 33) return { emoji: '📚', label: 'Keep learning!', color: 'text-amber-600' };
    return { emoji: '💡', label: 'Better luck next time', color: 'text-slate-500' };
  };

  // ─── RESULT SCREEN ─────────────────────────────────────────────────────────
  if (phase === 'result') {
    const { emoji, label, color } = scoreMeta();
    return (
      <div
        id={`quiz-result-${stage.id}`}
        className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#1B3A6B] px-6 py-5 text-center">
          <p className="text-white/70 text-xs uppercase tracking-widest mb-1 font-semibold">Quiz Complete</p>
          <h2 className="text-white text-xl font-bold">{stage.title}</h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Score card */}
          <div className="flex flex-col items-center gap-1 py-4">
            <span className="text-6xl mb-2">{emoji}</span>
            <p className={`text-3xl font-bold mt-2 ${color}`}>
              {totalScore} / {TOTAL_QUESTIONS}
            </p>
            <p className={`text-sm font-semibold ${color}`}>{label}</p>
          </div>

          {/* Answer breakdown */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">
              Answer Review
            </p>
            {stage.quiz.map((q, idx) => {
              const ans = answers[idx];
              const isCorrect = ans?.chosen === q.correctIndex;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border-2 p-5 ${isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}
                >
                  <p className="text-sm font-bold text-[#1B3A6B] mb-2">
                    {idx + 1}. {q.question}
                  </p>
                  <p className={`text-xs font-semibold ${isCorrect ? 'text-[#0F6E56]' : 'text-red-700'}`}>
                    {isCorrect ? '✓ Correct' : `✗ You chose: "${q.options[ans?.chosen ?? 0]}"`}
                  </p>
                  {!isCorrect && (
                    <p className="text-xs font-semibold text-[#0F6E56] mt-1">
                      ✓ Correct: "{q.options[q.correctIndex]}"
                    </p>
                  )}
                  <p className="text-xs text-slate-600 mt-3 font-medium bg-white/60 p-3 rounded-lg">{q.explanation}</p>
                </div>
              );
            })}
          </div>

          <button
            id={`quiz-done-${stage.id}`}
            onClick={onClose}
            className="w-full py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-sm"
          >
            Done — Continue Simulation
          </button>
        </div>
      </div>
    );
  }

  // ─── QUESTION SCREEN ────────────────────────────────────────────────────────
  const progressPct = ((currentIndex) / TOTAL_QUESTIONS) * 100;

  return (
    <div
      id={`quiz-modal-${stage.id}`}
      className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-[#1B3A6B] px-6 py-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-white/90 text-sm font-bold uppercase tracking-wider">
            {stage.title} Quiz
          </p>
          <p className="text-white/90 text-sm font-bold">
            {currentIndex + 1} / {TOTAL_QUESTIONS}
          </p>
        </div>
        {/* Progress bar */}
        <div className="w-full bg-white/20 rounded-full h-2">
          <div
            className="bg-[#2563EB] rounded-full h-2 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        {/* Question */}
        <p className="text-lg font-bold text-[#1B3A6B] leading-snug">
          {currentQ.question}
        </p>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((option, idx) => (
            <button
              key={idx}
              id={`quiz-option-${stage.id}-q${currentIndex}-opt${idx}`}
              onClick={() => handleSelect(idx)}
              className={getOptionClass(idx)}
              disabled={confirmed}
            >
              <span className="inline-flex items-center gap-3 w-full">
                <span className="w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center text-xs font-bold border-current">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{option}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Explanation (shown after confirming) */}
        {confirmed && (
          <div className="bg-[#0F6E56]/10 border-l-4 border-[#0F6E56] rounded-r-xl px-5 py-4 text-sm text-[#0F6E56] font-medium">
            💡 {currentQ.explanation}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            id={`quiz-cancel-${stage.id}`}
            onClick={onClose}
            className="flex-1 py-3 border-2 border-slate-200 text-slate-500 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all"
          >
            Cancel
          </button>
          {!confirmed ? (
            <button
              id={`quiz-confirm-${stage.id}-q${currentIndex}`}
              onClick={handleConfirm}
              disabled={selected === null}
              className="flex-1 py-3 bg-[#1B3A6B] hover:bg-blue-900 disabled:opacity-40 text-white text-sm font-bold rounded-xl transition-all shadow-sm"
            >
              Confirm Answer
            </button>
          ) : (
            <button
              id={`quiz-next-${stage.id}-q${currentIndex}`}
              onClick={handleNext}
              className="flex-1 py-3 bg-[#0F6E56] hover:bg-green-800 text-white text-sm font-bold rounded-xl transition-all shadow-sm"
            >
              {currentIndex + 1 < TOTAL_QUESTIONS ? 'Next Question →' : 'See Results 🏁'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

QuizModal.propTypes = {
  stage: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    quiz: PropTypes.arrayOf(PropTypes.shape({
      question: PropTypes.string.isRequired,
      options: PropTypes.arrayOf(PropTypes.string).isRequired,
      correctIndex: PropTypes.number.isRequired,
      explanation: PropTypes.string.isRequired,
    })).isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};
