import { useState } from 'react';
import { ChevronRight, CheckCircle2, Clock, Users, FileText, AlertTriangle, ExternalLink, BookOpen } from 'lucide-react';
import quizData from '../../lib/quizData';
import QuizModal from '../quiz/QuizModal';
import { ECI_LINKS } from '../../lib/eciLinks';

// ── Rich content per stage ──────────────────────────────────────────────────
const STAGE_META = {
  registration: {
    icon: '📝',
    gradient: 'from-blue-600 to-indigo-500',
    tagline: 'Be counted. Be heard.',
    heroStat: { value: '97 Cr+', label: 'Registered voters in India (2024)' },
    keyFacts: [
      { icon: FileText, text: 'Fill Form 6 online at the NVSP portal or through the Voter Helpline app' },
      { icon: Clock, text: 'You must be 18+ years on the qualifying date (Jan 1 of the enrollment year)' },
      { icon: Users, text: 'BLO (Booth Level Officer) visits your address for door-to-door verification' },
    ],
    process: [
      { step: 1, title: 'Apply', desc: 'Submit Form 6 with age & address proof' },
      { step: 2, title: 'Verify', desc: 'BLO visits your home to verify details' },
      { step: 3, title: 'Enroll', desc: 'Name added to the electoral roll' },
      { step: 4, title: 'Receive EPIC', desc: 'Get your Voter ID card (e-EPIC available digitally)' },
    ],
    didYouKnow: 'India has the largest electorate in the world — over 96.8 crore registered voters participated in the 2024 General Elections!',
    eciLink: ECI_LINKS?.find(l => l.label.includes('Register')),
  },
  nomination: {
    icon: '🏅',
    gradient: 'from-amber-500 to-orange-500',
    tagline: 'Who will represent you?',
    heroStat: { value: '8,360', label: 'Candidates contested in 2024 Lok Sabha' },
    keyFacts: [
      { icon: FileText, text: 'Candidates file affidavits (Form 26) disclosing assets, liabilities, and criminal cases' },
      { icon: AlertTriangle, text: 'Returning Officer can reject invalid nominations during scrutiny' },
      { icon: Clock, text: 'Candidates can withdraw nominations until the last date of withdrawal' },
    ],
    process: [
      { step: 1, title: 'File Papers', desc: 'Submit nomination with ₹25,000 security deposit' },
      { step: 2, title: 'Scrutiny', desc: 'Returning Officer checks validity of papers' },
      { step: 3, title: 'Withdrawal', desc: 'Candidates may withdraw before the deadline' },
      { step: 4, title: 'Final List', desc: 'Official list of contesting candidates is published' },
    ],
    didYouKnow: 'Under Indian law, even a person in prison can contest elections — they just cannot vote while imprisoned!',
    eciLink: null,
  },
  campaigning: {
    icon: '📣',
    gradient: 'from-emerald-500 to-green-500',
    tagline: 'Ideas compete for your support.',
    heroStat: { value: '₹1,35,711 Cr', label: 'Estimated expenditure in 2024 elections' },
    keyFacts: [
      { icon: AlertTriangle, text: 'Model Code of Conduct (MCC) comes into force from the date of election announcement' },
      { icon: Clock, text: 'Campaign silence period begins 48 hours before polling — no rallies or public meetings allowed' },
      { icon: Users, text: 'cVIGIL app lets any citizen report MCC violations with geotagged evidence in real-time' },
    ],
    process: [
      { step: 1, title: 'MCC Starts', desc: 'All parties bound by election conduct rules' },
      { step: 2, title: 'Campaign Phase', desc: 'Rallies, advertising, door-to-door canvassing' },
      { step: 3, title: 'Silence Period', desc: '48 hours before voting — campaigning stops' },
      { step: 4, title: 'Voter Awareness', desc: 'ECI runs SVEEP campaigns for voter education' },
    ],
    didYouKnow: 'The ECI\'s SVEEP (Systematic Voters Education & Electoral Participation) program uses festivals, sports, and art to boost voter turnout!',
    eciLink: ECI_LINKS?.find(l => l.label.includes('cVIGIL')),
  },
  polling: {
    icon: '🗳️',
    gradient: 'from-red-500 to-rose-500',
    tagline: 'Your moment of democratic power.',
    heroStat: { value: '10.5 Lakh+', label: 'Polling stations set up across India (2024)' },
    keyFacts: [
      { icon: FileText, text: 'EPIC (Voter ID) is the primary ID — but 11 alternate photo IDs are accepted' },
      { icon: Users, text: 'Voters get indelible ink on their left index finger to prevent double voting' },
      { icon: Clock, text: 'If you\'re in line before closing time, you WILL be allowed to vote' },
    ],
    process: [
      { step: 1, title: 'Queue & ID', desc: 'Join the queue with your Voter ID or alternate ID' },
      { step: 2, title: 'Verification', desc: 'Polling officer checks your name in the voter list' },
      { step: 3, title: 'Ink & Vote', desc: 'Indelible ink applied, then press button on EVM' },
      { step: 4, title: 'VVPAT Slip', desc: 'Paper slip shows your choice for 7 seconds' },
    ],
    didYouKnow: 'The longest journey an EVM has taken is to a polling station with just ONE registered voter in the Gir Forest, Gujarat!',
    eciLink: ECI_LINKS?.find(l => l.label.includes('Booth')),
  },
  counting: {
    icon: '🔢',
    gradient: 'from-violet-500 to-purple-500',
    tagline: 'Every vote is tallied under scrutiny.',
    heroStat: { value: '55 Lakh+', label: 'EVMs used across all phases (2024)' },
    keyFacts: [
      { icon: FileText, text: 'EVMs are stored in strong rooms under CCTV surveillance and armed security' },
      { icon: Users, text: 'Counting agents from all parties observe every table to ensure transparency' },
      { icon: AlertTriangle, text: 'VVPAT slips of 5 random booths per constituency are cross-verified with EVM results' },
    ],
    process: [
      { step: 1, title: 'Strong Room', desc: 'Sealed EVMs moved under security to counting halls' },
      { step: 2, title: 'Round-by-Round', desc: 'EVMs opened in batches, results tallied per round' },
      { step: 3, title: 'VVPAT Audit', desc: '5 random booths cross-verified with paper trail' },
      { step: 4, title: 'Declaration', desc: 'Returning Officer announces constituency result' },
    ],
    didYouKnow: 'India\'s EVMs are standalone devices with no Wi-Fi, Bluetooth, or internet connectivity — making them hack-resistant by design!',
    eciLink: null,
  },
  results: {
    icon: '🏆',
    gradient: 'from-cyan-500 to-teal-500',
    tagline: 'Democracy delivers its verdict.',
    heroStat: { value: '272', label: 'Seats needed for Lok Sabha majority (of 543)' },
    keyFacts: [
      { icon: Users, text: 'The President invites the leader commanding majority support to form the government' },
      { icon: FileText, text: 'Results are notified in the Official Gazette and published on results.eci.gov.in' },
      { icon: Clock, text: 'New government takes oath within days of result declaration' },
    ],
    process: [
      { step: 1, title: 'Results Declared', desc: 'All 543 constituencies announce their winners' },
      { step: 2, title: 'Majority Check', desc: 'Party/coalition needs 272+ seats to form govt' },
      { step: 3, title: 'Govt Formation', desc: 'President invites majority leader as PM-designate' },
      { step: 4, title: 'Swearing In', desc: 'PM and Council of Ministers take oath of office' },
    ],
    didYouKnow: 'If no party gets 272 seats, it\'s called a "Hung Parliament" — the largest party must then form a coalition or face a floor test!',
    eciLink: ECI_LINKS?.find(l => l.label.includes('Official')),
  },
};

export default function ElectionSimulation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [completedStages, setCompletedStages] = useState([]);

  // Polling interaction state
  const [votedCandidate, setVotedCandidate] = useState(null);
  const [voteConfirmed, setVoteConfirmed] = useState(false);

  const stage = quizData[currentStep];
  const meta = STAGE_META[stage.id];
  const isLastStep = currentStep === quizData.length - 1;

  const handleTakeQuiz = () => {
    setShowQuiz(true);
  };

  const handleQuizClose = () => {
    setShowQuiz(false);
    setCompletedStages(prev => [...prev, stage.id]);
    if (!isLastStep) {
      setCurrentStep(prev => prev + 1);
      setVotedCandidate(null);
      setVoteConfirmed(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-5">
      {/* ── Stage Navigation Tabs ─────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 min-w-max">
          {quizData.map((s, idx) => {
            const m = STAGE_META[s.id];
            const isCurrent = idx === currentStep;
            const isCompleted = completedStages.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => { if (idx <= currentStep || isCompleted) { setCurrentStep(idx); setShowQuiz(false); } }}
                disabled={idx > currentStep && !isCompleted}
                aria-label={`Go to ${s.title} stage`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shrink-0 ${
                  isCurrent
                    ? 'bg-gradient-to-r ' + m.gradient + ' text-white shadow-md scale-[1.02]'
                    : isCompleted
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-slate-50 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span className="text-lg">{m.icon}</span>
                <span className="hidden md:inline">{s.title}</span>
                {isCompleted && <CheckCircle2 className="w-4 h-4 text-green-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Content ──────────────────────────────────────────────── */}
      {!showQuiz ? (
        <div className="animate-fade-in" key={stage.id}>
          {/* Hero Banner */}
          <div className={`bg-gradient-to-br ${meta.gradient} rounded-2xl p-8 md:p-10 text-white relative overflow-hidden shadow-lg mb-5`}>
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full blur-xl" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-5xl md:text-6xl animate-float drop-shadow-lg">{meta.icon}</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Stage {currentStep + 1} of 6</p>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight">{stage.title}</h2>
                  </div>
                </div>
                <p className="text-lg text-white/80 font-medium italic">{meta.tagline}</p>
              </div>

              {/* Big Stat */}
              <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-5 text-center min-w-[180px]">
                <p className="text-3xl md:text-4xl font-black">{meta.heroStat.value}</p>
                <p className="text-xs text-white/70 font-medium mt-1 leading-tight">{meta.heroStat.label}</p>
              </div>
            </div>
          </div>

          {/* Two-column content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Left: Key Facts */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h3 className="flex items-center gap-2 text-[#1B3A6B] font-bold text-lg mb-5">
                <BookOpen className="w-5 h-5 text-[#2563EB]" />
                Key Facts
              </h3>
              <div className="space-y-4">
                {meta.keyFacts.map((fact, i) => (
                  <div key={i} className="flex gap-4 items-start group">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                      <fact.icon className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed pt-2">{fact.text}</p>
                  </div>
                ))}
              </div>

              {/* Did You Know */}
              <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                <span className="text-2xl shrink-0">💡</span>
                <div>
                  <p className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">Did You Know?</p>
                  <p className="text-sm text-amber-800 leading-relaxed">{meta.didYouKnow}</p>
                </div>
              </div>
            </div>

            {/* Right: Process Flow */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="flex items-center gap-2 text-[#1B3A6B] font-bold text-lg mb-5">
                <CheckCircle2 className="w-5 h-5 text-[#0F6E56]" />
                How It Works
              </h3>
              <div className="space-y-0">
                {meta.process.map((p, i) => (
                  <div key={i} className="flex gap-4 group relative">
                    {/* Vertical connector */}
                    {i < meta.process.length - 1 && (
                      <div className="absolute left-5 top-10 w-0.5 h-full bg-slate-100" />
                    )}
                    <div className="relative z-10">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
                        {p.step}
                      </div>
                    </div>
                    <div className="pb-7 flex-1">
                      <p className="font-bold text-[#1B3A6B] text-sm">{p.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Citizen Actions */}
              <div className="mt-2 bg-[#0F6E56]/5 border border-[#0F6E56]/15 rounded-xl p-4">
                <p className="text-xs font-bold text-[#0F6E56] uppercase tracking-wider mb-3">🏛️ Your Citizen Actions</p>
                <ul className="space-y-2">
                  {stage.citizenActions.map((action, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-slate-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0F6E56] shrink-0 mt-0.5" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Polling Day: Mock EVM */}
          {stage.id === 'polling' && (
            <div className="mt-5 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              {!voteConfirmed ? (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 max-w-2xl mx-auto">
                  <div className="text-center mb-6">
                    <span className="text-4xl mb-2 block">🗳️</span>
                    <h4 className="font-bold text-[#1B3A6B] text-xl mb-1">Experience the EVM</h4>
                    <p className="text-sm text-slate-500">Try casting a mock vote on this simulated Electronic Voting Machine</p>
                  </div>
                  <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 space-y-3">
                    {['Candidate A — Development Party', 'Candidate B — Progressive Front', 'Candidate C — Green Alliance', 'NOTA — None of the Above'].map((cand, i) => (
                      <button
                        key={i}
                        onClick={() => setVotedCandidate(i)}
                        aria-label={`Vote for ${cand}`}
                        className={`w-full p-4 rounded-xl border-2 flex justify-between items-center transition-all duration-200 ${
                          votedCandidate === i
                            ? 'border-[#2563EB] bg-blue-50 shadow-sm'
                            : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                            votedCandidate === i ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {i + 1}
                          </div>
                          <span className="font-semibold text-slate-700 text-sm">{cand}</span>
                        </div>
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                          votedCandidate === i ? 'border-[#2563EB] bg-[#2563EB]' : 'border-slate-300'
                        }`}>
                          {votedCandidate === i && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                        </div>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setVoteConfirmed(true)}
                    disabled={votedCandidate === null}
                    className="w-full mt-5 py-4 bg-gradient-to-r from-[#1B3A6B] to-[#2563EB] hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-md text-lg"
                  >
                    Press to Vote ✓
                  </button>
                </div>
              ) : (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-[#0F6E56] rounded-2xl p-8 text-center max-w-md mx-auto animate-slide-up shadow-md">
                  <div className="text-5xl mb-3 animate-float">🔊</div>
                  <h4 className="font-black text-[#0F6E56] text-2xl mb-2">BEEP!</h4>
                  <p className="text-sm text-green-700 font-medium mb-1">Your vote has been securely recorded.</p>
                  <p className="text-xs text-green-600/70">The VVPAT printer showed your selection for 7 seconds.</p>
                </div>
              )}
            </div>
          )}

          {/* Results: Animated Chart */}
          {stage.id === 'results' && (
            <div className="mt-5 bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h4 className="font-bold text-[#1B3A6B] text-lg mb-6 text-center">Mock Election Results</h4>
              <div className="flex items-end justify-center gap-6 h-52 pb-2 border-b-2 border-l-2 border-slate-200 pl-2">
                {[
                  { name: 'NDA', seats: 292, pct: 80, color: 'from-orange-400 to-orange-600' },
                  { name: 'INDIA', seats: 234, pct: 64, color: 'from-blue-400 to-blue-600' },
                  { name: 'Others', seats: 17, pct: 10, color: 'from-slate-300 to-slate-400' },
                ].map((party, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1 max-w-[120px]">
                    <span className="text-sm font-black text-[#1B3A6B]">{party.seats}</span>
                    <div
                      className={`w-full bg-gradient-to-t ${party.color} rounded-t-lg animate-grow-bar shadow-sm`}
                      style={{ height: `${party.pct}%`, transformOrigin: 'bottom', animationDelay: `${i * 0.2}s` }}
                      role="img"
                      aria-label={`${party.name}: ${party.seats} seats`}
                    />
                    <span className="text-xs font-bold text-slate-600">{party.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-slate-400 mt-4 font-medium">
                Majority mark: 272 seats (shown for educational purposes — data is illustrative)
              </p>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="mt-5 flex flex-col sm:flex-row items-center gap-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            {meta.eciLink && (
              <a
                href={meta.eciLink.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#2563EB] text-[#2563EB] font-bold rounded-xl hover:bg-blue-50 transition-colors text-sm shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                {meta.eciLink.label}
              </a>
            )}
            <button
              onClick={handleTakeQuiz}
              disabled={stage.id === 'polling' && !voteConfirmed}
              className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#1B3A6B] to-[#2563EB] hover:opacity-90 disabled:opacity-40 text-white font-bold rounded-xl transition-all shadow-md text-sm"
            >
              {isLastStep ? 'Take Final Quiz & Finish' : 'Take the Quiz & Continue'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* ECI Deadline */}
          <div className="mt-4 text-center">
            <p className="text-xs text-slate-400 font-medium flex items-center justify-center gap-1.5">
              <Clock className="w-3 h-3" />
              {stage.eciDeadline}
            </p>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto w-full animate-slide-up">
          <QuizModal stage={stage} onClose={handleQuizClose} />
        </div>
      )}
    </div>
  );
}
