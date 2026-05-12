import { useState, useMemo } from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  Pencil, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ChevronLeft,
  RotateCcw,
  Star,
  Info,
  Layers,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GRAMMAR_RULES, PRACTICE_SENTENCES, VOCABULARY } from './data';

// --- Components ---

/**
 * A playful SVG decoration for 6th graders
 */
const Decoration = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
    <path d="M50 20V30M50 70V80M20 50H30M70 50H80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'grammar' | 'practice' | 'vocab'>('grammar');
  const [currentSentenceIdx, setCurrentSentenceIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [feedback, setFeedback] = useState<{ id: number; status: 'correct' | 'wrong' | null }>({ id: -1, status: null });

  const currentSentence = PRACTICE_SENTENCES[currentSentenceIdx];
  const progress = ((currentSentenceIdx + 1) / PRACTICE_SENTENCES.length) * 100;

  const score = useMemo(() => {
    return PRACTICE_SENTENCES.reduce((acc, s) => {
      return acc + (answers[s.id] === s.correct ? 1 : 0);
    }, 0);
  }, [answers]);

  const handleSelect = (sentenceId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [sentenceId]: value }));
    
    // Immediate feedback
    const correct = PRACTICE_SENTENCES.find(s => s.id === sentenceId)?.correct === value;
    setFeedback({ id: sentenceId, status: correct ? 'correct' : 'wrong' });
  };

  const nextSentence = () => {
    if (currentSentenceIdx < PRACTICE_SENTENCES.length - 1) {
      setCurrentSentenceIdx(prev => prev + 1);
      setFeedback({ id: -1, status: null });
    } else {
      setShowResults(true);
    }
  };

  const prevSentence = () => {
    if (currentSentenceIdx > 0) {
      setCurrentSentenceIdx(prev => prev - 1);
      setFeedback({ id: -1, status: null });
    }
  };

  const resetPractice = () => {
    setAnswers({});
    setCurrentSentenceIdx(0);
    setShowResults(false);
    setFeedback({ id: -1, status: null });
  };

  return (
    <div className="min-h-screen bg-sky-50 font-sans text-slate-800 selection:bg-sky-200">
      {/* Header */}
      <header className="bg-white border-b border-sky-100 sticky top-0 z-50 overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <Decoration className="w-24 h-24 text-sky-500 animate-spin-slow" />
        </div>
        <div className="max-w-4xl mx-auto px-6 py-8 md:py-10 flex flex-col items-center text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-sky-500 p-4 rounded-3xl mb-4 shadow-xl shadow-sky-200"
          >
            <GraduationCap className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
            English Workshop: <span className="text-sky-600">G14</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium max-w-xl">
             Question Tags (Bestätigungsfragen)
          </p>
        </div>

        {/* Tab Navigation - Larger for iPad touch */}
        <nav className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-center gap-2 md:gap-8 overflow-x-auto no-scrollbar">
          {[
            { id: 'grammar', label: 'Rules', icon: BookOpen },
            { id: 'practice', label: 'Practice', icon: Pencil },
            { id: 'vocab', label: 'Words', icon: Layers },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`
                flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm md:text-base transition-all duration-300 whitespace-nowrap
                ${activeTab === tab.id 
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-200 -translate-y-1' 
                  : 'text-slate-500 hover:bg-sky-50 hover:text-sky-600'}
              `}
              id={`tab-${tab.id}`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'grammar' && (
            <motion.section
              key="grammar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
              id="grammar-section"
            >
              {/* Intro Card */}
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-sky-100 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none">
                  <Decoration className="w-40 h-40 text-sky-500" />
                </div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600">
                    <Info className="w-6 h-6" />
                  </div>
                  Was sind Question Tags?
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-lg leading-relaxed text-slate-600 mb-6">
                    Bestätigungsfragen (Question Tags) sind kurze Fragen am Ende eines Aussagesatzes. 
                    Sie entsprechen dem deutschen „nicht wahr?“, „oder?“ bzw. „stimmt's?“ und kommen häufig im mündlichen Sprachgebrauch vor.
                  </p>
                  <div className="bg-sky-50 border-l-4 border-sky-400 p-6 rounded-r-2xl">
                    <h3 className="text-sky-800 font-bold mb-2 flex items-center gap-2">
                       Die Grundregel
                    </h3>
                    <p className="text-sky-700 italic">
                      "Du bildest Bestätigungsfragen, indem du das <strong>Hilfsverb</strong> des Hauptsatzes <strong>mit anderer Polung</strong> wiederholst."
                    </p>
                    <ul className="text-sky-700 mt-2 list-disc list-inside">
                      <li>Bejahter Hauptsatz → verneinte Tag</li>
                      <li>Verneinter Hauptsatz → bejahter Tag</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Rules Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {['polarity', 'verbs', 'have', 'special'].map(type => (
                  <div key={type} className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 hover:border-sky-300 transition-colors">
                    <h3 className="text-xl font-bold capitalize mb-4 flex items-center gap-2 text-sky-600">
                      <Sparkles className="w-5 h-5" />
                      {type === 'polarity' ? 'Polung' : type === 'verbs' ? 'Hilfsverben / do' : type === 'have' ? 'Sonderfall "have"' : 'Besonderheiten'}
                    </h3>
                    <div className="space-y-4">
                      {GRAMMAR_RULES.filter(r => r.type === type).map((rule, idx) => (
                        <div key={idx} className="group">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-slate-800 bg-sky-50 px-2 py-0.5 rounded-lg border border-sky-100">
                              {rule.rule}
                            </span>
                            <span className="text-xs text-slate-400 font-medium italic">({rule.condition})</span>
                          </div>
                          <p className="text-sm font-bold text-sky-700 mb-1">
                            {rule.example}
                          </p>
                          <p className="text-xs text-slate-500 leading-snug pl-2 border-l-2 border-sky-100 group-hover:border-sky-400 transition-colors">
                            {rule.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* S-V-O Rule Card - Adapted to Intonation */}
                <div className="md:col-span-1 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-[2.5rem] p-8 shadow-xl">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-sky-400" />
                     Satzmelodie (Intonation)
                  </h3>
                  <p className="text-slate-300 text-sm mb-6">
                    Achte auf die Melodie am Ende der Frage. Sie ändert die Bedeutung:
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="w-8 h-8 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">↗</div>
                      <div>
                        <p className="font-bold text-sky-300">Stimme steigt</p>
                        <p className="text-xs text-slate-400 font-medium">Es ist eine echte Frage (du weißt die Antwort nicht).</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">↘</div>
                      <div>
                        <p className="font-bold text-emerald-300">Stimme fällt</p>
                        <p className="text-xs text-slate-400 font-medium">Du erwartest nur eine Bestätigung (du kennst die Antwort bereits).</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {activeTab === 'practice' && (
            <motion.section
              key="practice"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
              id="practice-section"
            >
              {!showResults ? (
                <div className="flex flex-col gap-6">
                  {/* Progress Header */}
                  <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-sky-100 flex items-center gap-6">
                    <div className="relative w-20 h-20 shrink-0">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="40" cy="40" r="35" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                        <motion.circle 
                          cx="40" cy="40" r="35" fill="none" stroke="#0ea5e9" strokeWidth="8" 
                          strokeDasharray="220"
                          initial={{ strokeDashoffset: 220 }}
                          animate={{ strokeDashoffset: 220 - (220 * progress) / 100 }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center font-black text-sky-600">
                        {currentSentenceIdx + 1}/20
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold mb-1">Practice Workshop</h2>
                      <p className="text-slate-500 text-sm">Find the correct Question Tag.</p>
                    </div>
                  </div>

                  {/* Question Card */}
                  <div className="bg-white rounded-[3rem] p-8 md:p-14 shadow-xl shadow-sky-100 border border-sky-200 flex flex-col min-h-[450px]">
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="text-xl md:text-3xl font-medium text-slate-700 leading-relaxed md:leading-loose text-center md:text-left">
                        {currentSentence.textBefore && <span className="mr-3">{currentSentence.textBefore}</span>}
                        
                        <div className="inline-block relative m-2 md:m-0">
                          <select
                            value={answers[currentSentence.id] || ''}
                            onChange={(e) => handleSelect(currentSentence.id, e.target.value)}
                            className={`
                              appearance-none cursor-pointer outline-none bg-sky-50 border-2 rounded-2xl px-6 py-2 md:py-4 pr-12
                              font-black text-sky-700 transition-all text-xl md:text-3xl min-w-[200px]
                              ${feedback.id === currentSentence.id && feedback.status === 'correct' ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : ''}
                              ${feedback.id === currentSentence.id && feedback.status === 'wrong' ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-sky-200'}
                            `}
                          >
                            <option value="" disabled>... ? ...</option>
                            {currentSentence.options.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-sky-400">
                            {feedback.id === currentSentence.id ? (
                              feedback.status === 'correct' ? <CheckCircle2 className="text-emerald-500" /> : <XCircle className="text-rose-500" />
                            ) : (
                              <ChevronRight className="rotate-90" />
                            )}
                          </div>
                        </div>

                        {currentSentence.textAfter && <span className="ml-3">{currentSentence.textAfter}</span>}
                      </div>

                      {/* Hint Area */}
                      <AnimatePresence>
                        {feedback.id === currentSentence.id && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`mt-10 p-6 rounded-3xl text-base md:text-lg font-medium flex items-start gap-4
                              ${feedback.status === 'correct' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-sky-50 text-sky-700 border border-sky-100'}
                            `}
                          >
                            <div className="mt-1">
                              {feedback.status === 'correct' ? <Sparkles className="w-6 h-6 text-emerald-500" /> : <Info className="w-6 h-6 text-sky-500" />}
                            </div>
                            <div>
                              <p className="font-bold mb-1">{feedback.status === 'correct' ? 'Genau richtig!' : 'Hier ein Tipp:'}</p>
                              <p className="opacity-90">{feedback.status === 'correct' ? 'Weiter so!' : currentSentence.hint}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Navigation - Touch friendly */}
                    <div className="mt-12 flex items-center justify-between gap-4">
                      <button
                        onClick={prevSentence}
                        disabled={currentSentenceIdx === 0}
                        className="h-20 px-8 rounded-3xl bg-white border-2 border-slate-200 text-slate-400 font-black disabled:opacity-30 disabled:cursor-not-allowed hover:border-sky-400 hover:text-sky-600 transition-all flex items-center gap-2"
                      >
                        <ChevronLeft className="w-6 h-6" />
                        <span className="hidden md:inline">Zurück</span>
                      </button>
                      
                      <button
                        onClick={nextSentence}
                        disabled={!answers[currentSentence.id]}
                        className={`
                          h-20 px-12 rounded-3xl font-black transition-all flex items-center gap-2 text-xl
                          ${answers[currentSentence.id] 
                            ? 'bg-sky-500 text-white shadow-xl shadow-sky-200 hover:scale-105 active:scale-95' 
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'}
                        `}
                      >
                        <span>{currentSentenceIdx === PRACTICE_SENTENCES.length - 1 ? 'Auswertung' : 'Nächster'}</span>
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Results View */
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-white rounded-[4rem] p-12 text-center shadow-2xl shadow-sky-100 border border-sky-100"
                >
                  <div className="w-32 h-32 bg-sky-500 text-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 rotate-12 animate-pulse shadow-2xl shadow-sky-200">
                    <Star className="w-16 h-16 fill-white" />
                  </div>
                  <h2 className="text-5xl font-black mb-6">Großartige Arbeit!</h2>
                  <p className="text-slate-500 text-2xl mb-12">
                    Du hast <span className="text-sky-600 font-black">{score} von {PRACTICE_SENTENCES.length}</span> Tags richtig gesetzt.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 max-w-lg mx-auto">
                    <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100 flex flex-col items-center">
                      <div className="text-5xl font-black text-emerald-600">{Math.round((score/PRACTICE_SENTENCES.length)*100)}%</div>
                      <div className="text-sm text-emerald-700 font-bold uppercase tracking-widest mt-2">Genauigkeit</div>
                    </div>
                    <div className="bg-sky-50 p-8 rounded-[2.5rem] border border-sky-100 flex flex-col items-center">
                      <div className="text-5xl font-black text-sky-600">{PRACTICE_SENTENCES.length}</div>
                      <div className="text-sm text-sky-700 font-bold uppercase tracking-widest mt-2">Sätze</div>
                    </div>
                  </div>

                  <button
                    onClick={resetPractice}
                    className="flex items-center gap-4 bg-slate-900 text-white px-12 py-6 rounded-3xl font-black text-xl hover:bg-sky-600 hover:scale-105 active:scale-95 transition-all mx-auto shadow-xl"
                  >
                    <RotateCcw className="w-8 h-8" />
                    Nochmal versuchen
                  </button>
                </motion.div>
              )}
            </motion.section>
          )}

          {activeTab === 'vocab' && (
            <motion.section
              key="vocab"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-sky-100"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-sky-100 rounded-[1.5rem] flex items-center justify-center text-sky-600 shadow-inner">
                    <Layers className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 leading-none mb-1">Word Power</h2>
                    <p className="text-slate-500 text-lg font-medium">Unit 6 Vocabulary</p>
                  </div>
                </div>
                <div className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-2xl font-black text-xl flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-emerald-500" />
                  {VOCABULARY.length} Words
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {VOCABULARY.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 1 : -1 }}
                    className="group bg-slate-50 p-8 rounded-[3rem] border-2 border-transparent hover:border-sky-300 hover:bg-white hover:shadow-xl hover:shadow-sky-50 transition-all cursor-default relative overflow-hidden"
                  >
                    <div className="absolute -top-4 -right-4 opacity-0 group-hover:opacity-10 text-sky-500">
                      <Decoration className="w-20 h-20" />
                    </div>
                    <div className="text-sky-600 font-black mb-3">
                      <span className="text-2xl tracking-tight">{item.word}</span>
                    </div>
                    <div className="bg-slate-200/50 h-[2px] w-8 mb-3 rounded-full group-hover:w-full transition-all duration-500" />
                    <div className="text-slate-500 text-base font-bold uppercase tracking-wider group-hover:text-slate-800 transition-colors">
                      {item.translation}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Interactive Footer */}
      <footer className="mt-24 py-16 border-t border-sky-100 overflow-hidden relative bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="flex items-center gap-6 opacity-40">
             <div className="w-16 h-16 bg-sky-200 rounded-3xl flex items-center justify-center transform hover:rotate-12 transition-transform hover:opacity-100">
               <BookOpen className="text-sky-600 w-8 h-8" />
             </div>
             <div className="w-20 h-20 bg-emerald-200 rounded-[2rem] flex items-center justify-center transform hover:-rotate-12 transition-transform hover:opacity-100">
               <Star className="text-emerald-600 w-10 h-10 fill-emerald-600/20" />
             </div>
             <div className="w-16 h-16 bg-amber-200 rounded-3xl flex items-center justify-center transform hover:rotate-12 transition-transform hover:opacity-100">
               <GraduationCap className="text-amber-600 w-8 h-8" />
             </div>
           </div>
           <div className="text-center md:text-right">
             <p className="text-lg font-black text-slate-800 mb-1">G14 Grammar Workshop</p>
             <p className="text-sm font-bold text-slate-400 mb-4 tracking-widest uppercase">Unit 6: Media Project</p>
             <div className="flex items-center justify-center md:justify-end gap-3 text-sky-400">
                <Decoration className="w-6 h-6 animate-pulse" />
                <Decoration className="w-8 h-8 animate-spin-slow" />
                <Decoration className="w-6 h-6 animate-ping" />
             </div>
           </div>
        </div>
        
        {/* Large Decorative SVGs for background */}
        <div className="absolute left-[-100px] bottom-[-100px] pointer-events-none opacity-[0.03]">
          <Decoration className="w-[500px] h-[500px] text-sky-600 animate-spin-slow rotate-45" />
        </div>
        <div className="absolute right-[-150px] top-[-150px] pointer-events-none opacity-[0.03]">
          <Decoration className="w-[600px] h-[600px] text-emerald-600 animate-spin-slow" />
        </div>
      </footer>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
