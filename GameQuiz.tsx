import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, CheckCircle, RotateCw, Sparkles, Award, FileBadge, User, ArrowRight, BookOpen } from 'lucide-react';
import { quizQuestions } from './data';
import { QuizQuestion } from './types';

interface GameQuizProps {
  onAddXp: (amount: number) => void;
}

export default function GameQuiz({ onAddXp }: GameQuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  
  const [correctAnswersCount, setCorrectAnswersCount] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  
  // Certificate states
  const [studentName, setStudentName] = useState<string>('');
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  useEffect(() => {
    // Pick 10 randomized or ordered questions from data
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectAnswersCount(0);
    setFinished(false);
    setShowCertificate(false);
  }, []);

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const correct = optionIdx === questions[currentIndex].correctIndex;
    setIsCorrect(correct);

    if (correct) {
      setCorrectAnswersCount(c => c + 1);
      onAddXp(20);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const restart = () => {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectAnswersCount(0);
    setFinished(false);
    setShowCertificate(false);
  };

  if (questions.length === 0) return null;
  const currentQuestion = questions[currentIndex];

  return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl border-2 border-slate-900 shadow-md overflow-hidden">
      {/* Game Head info */}
      <div className="bg-[#111827] border-b-2 border-slate-900 px-6 py-4 flex justify-between items-center text-white">
        <div>
          <span className="text-[10px] text-[#FF4B4B] font-black uppercase tracking-wider block">Խաղ 6: Գերազանցության Թեստ</span>
          <h3 className="text-sm font-black uppercase font-display text-slate-100">Ստուգեք ձեր ողջ գիտելիքները</h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Հարց՝ <span className="text-[#FF4B4B] font-black font-mono">{currentIndex + 1}/{questions.length}</span>
          </div>
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Ճիշտ՝ <span className="text-[#FF4B4B] font-black font-mono">{correctAnswersCount}</span>
          </div>
        </div>
      </div>

      {finished ? (
        <div className="p-8 text-center space-y-6">
          {!showCertificate ? (
            <>
              <motion.div
                initial={{ scale: 0.5, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                className="w-20 h-20 bg-[#FFF9F9] border-2 border-[#FFE4E4] text-[#FF4B4B] rounded-2xl flex items-center justify-center mx-auto shadow-sm"
              >
                <Award className="w-10 h-10" />
              </motion.div>
              <div className="space-y-2">
                <h4 className="text-xl font-black font-display uppercase tracking-tight text-slate-950">Թեստն ավարտվեց:</h4>
                <p className="text-sm text-[#4B5563] max-w-sm mx-auto font-medium">
                  Դուք պատասխանեցիք {questions.length} հարցի և ճիշտ պատասխանեցիք{' '}
                  <strong className="text-slate-950 font-extrabold">{correctAnswersCount}-ին</strong>:
                </p>
              </div>

              <div className="bg-[#F9FAFB] p-5 rounded-2xl border-2 border-[#D1D5DB] max-w-sm mx-auto">
                <div className="text-[10px] uppercase font-black tracking-wider text-[#9CA3AF]">Ձեր արդյունքը</div>
                <div className="text-3xl font-black text-[#FF4B4B] my-1 font-display">
                  {Math.round((correctAnswersCount / questions.length) * 100)}%
                </div>
                <div className="text-xs text-slate-500 font-semibold">( XP վաստակեցիք ամեն ճիշտ պատասխանի համար )</div>
              </div>

              {/* Certificate name input block */}
              {correctAnswersCount >= 5 ? (
                <div className="bg-[#FFF9F9] p-5 rounded-2xl border border-[#FFE4E4] max-w-md mx-auto space-y-3">
                  <span className="text-[10px] font-black text-[#FF4B4B] uppercase tracking-wider flex items-center gap-1.5 justify-center">
                    <Sparkles className="w-4 h-4 text-[#FF4B4B] fill-[#FF4B4B]" />
                    Ստացեք ավարտական վկայական
                  </span>
                  <p className="text-xs text-[#4B5563] font-medium leading-relaxed">
                    Մուտքագրեք ձեր անունը՝ իսպաներենի ապառնի ժամանակի տիրապետման պաշտոնական (վիրտուալ) սերտիֆիկատ ձևավորելու համար։
                  </p>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Գրեք ձեր անունը հայերեն կամ անգլերեն"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full bg-white border-2 border-[#D1D5DB] focus:border-black pl-10 pr-4 py-2.5 text-sm text-slate-950 rounded-xl focus:outline-none transition-all font-bold placeholder:text-slate-300"
                    />
                  </div>
                  <button
                    onClick={() => { if (studentName.trim()) setShowCertificate(true); }}
                    disabled={!studentName.trim()}
                    className="w-full py-3 bg-black hover:bg-[#FF4B4B] text-white disabled:opacity-30 disabled:hover:bg-black font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-sm cursor-pointer"
                  >
                    Գեներացնել սերտիֆիկատը
                  </button>
                </div>
              ) : (
                <p className="text-xs text-[#FF4B4B] italic bg-[#FFF9F9] border border-[#FFE4E4] p-3 rounded-xl max-w-sm mx-auto font-bold">
                  Մինիմում 50% արդյունքի դեպքում կարող եք ստանալ վկայական։ Խորհուրդ ենք տալիս նախ կարդալ կանոնները։
                </p>
              )}

              <button
                onClick={restart}
                className="px-6 py-3 bg-black hover:bg-[#FF4B4B] text-white font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-1.5 mx-auto cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Սկսել նորից
              </button>
            </>
          ) : (
            /* CERTIFICATE UI CARD DISPLAY */
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-zinc-50 p-6 md:p-8 rounded-3xl border-4 border-double border-amber-400 max-w-lg mx-auto relative overflow-hidden text-center space-y-6 shadow-sm"
            >
              {/* Corner flourishes */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-400" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-400" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-400" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-400" />

              <div className="space-y-1">
                <FileBadge className="w-16 h-16 text-amber-500 mx-auto fill-amber-100" />
                <h3 className="text-xs font-black tracking-widest text-[#FF4B4B] uppercase font-display leading-tight">ՎԿԱՅԱԿԱՆ ԳԵՐԱԶԱՆՑՈՒԹՅԱՆ</h3>
                <span className="text-[10px] text-slate-400 font-mono">CERTIFICATE OF SPANISH FUTURO MASTERY</span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-500 italic pb-1">Սույն դիպլոմը հավաստում է, որ</p>
                <h2 className="text-2xl font-black text-slate-900 border-b-2 border-dashed border-amber-300 pb-3 w-fit mx-auto px-6 uppercase tracking-wider font-displayAndSans">
                  {studentName}
                </h2>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-slate-700 max-w-sm mx-auto leading-relaxed font-semibold">
                  հաջողությամբ ուսումնասիրեց իսպաներենի ապառնի ժամանակները (<strong>Futuro Simple</strong> և <strong>Ir a + infinitivo</strong>) և փայլուն հանձնեց քննությունը՝{' '}
                  <strong className="text-[#FF4B4B] font-black">{correctAnswersCount}/{questions.length}</strong> արդյունքով։
                </p>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 pt-4 border-t border-slate-200">
                <span>Ամսաթիվ՝ {new Date().toLocaleDateString()}</span>
                <span className="text-[#FF4B4B] font-black">APARNI EXPERT BADGE</span>
              </div>

              <div className="flex gap-2 justify-center pt-2">
                <button
                  onClick={() => setShowCertificate(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-350 text-slate-800 text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Հետ
                </button>
                <button
                  onClick={restart}
                  className="px-4 py-2 bg-black hover:bg-[#FF4B4B] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Նորից անցնել
                </button>
              </div>
            </motion.div>
          )}
        </div>
      ) : (
        <div className="p-6 space-y-6">
          {/* Progress metric */}
          <div className="w-full bg-slate-150 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-[#FF4B4B] h-full transition-all duration-300"
              style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question title */}
          <div className="min-h-16 space-y-1">
            <span className="text-[10px] uppercase font-black text-[#FF4B4B] flex items-center gap-1 block">
              <HelpCircle className="w-3.5 h-3.5" />
              Հարց {currentIndex + 1}
            </span>
            <h4 className="text-base font-black text-slate-950 font-sans leading-snug">{currentQuestion.question}</h4>
          </div>

          {/* Options Grid stacked vertical */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              let styleClass = "border-[#D1D5DB] bg-white text-slate-800 hover:border-black";

              if (isAnswered) {
                if (idx === currentQuestion.correctIndex) {
                  styleClass = "border-black bg-[#10B981] text-white font-black shadow-xs";
                } else if (isSelected) {
                  styleClass = "border-black bg-[#FF4B4B] text-white font-black shadow-xs";
                } else {
                  styleClass = "opacity-40 border-[#D1D5DB] bg-slate-50 text-slate-400 pointer-events-none";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleOptionClick(idx)}
                  className={`w-full p-4 text-left rounded-xl border-2 text-xs font-black tracking-tight transition-all flex items-center justify-between cursor-pointer ${styleClass}`}
                >
                  <span>{opt}</span>
                  {isAnswered && idx === currentQuestion.correctIndex && (
                    <CheckCircle className="w-4 h-4 text-white shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Smart explanation segment */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border-2 ${
                  isCorrect
                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                    : 'bg-[#FFF9F9] border-[#FF4B4B] text-[#9F1239]'
                }`}
              >
                <div className="flex gap-2.5">
                  <BookOpen className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-black block uppercase tracking-wide">
                      {isCorrect ? "✓ ՃԻՇՏ Է!" : "✘ ՍԽԱԼ Է, սովորենք կանոնը."}
                    </span>
                    <p className="text-xs text-slate-700 mt-1 font-semibold leading-relaxed">
                      {currentQuestion.explanation}
                    </p>

                    <button
                      onClick={handleNext}
                      className="mt-3 px-5 py-2.5 bg-black hover:bg-[#FF4B4B] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Հաջորդ հարցը</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
