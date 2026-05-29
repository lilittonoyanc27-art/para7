import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, CheckCircle, RotateCw, Sparkles, Award, ArrowRight } from 'lucide-react';
import { irregularStems } from './data';
import { IrregularVerbStem } from './types';

interface GameIrregularProps {
  onAddXp: (amount: number) => void;
}

export default function GameIrregular({ onAddXp }: GameIrregularProps) {
  const [tasks, setTasks] = useState<IrregularVerbStem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(1); // Step 1: choosing stem, Step 2: conjugation confirm
  const [selectedStem, setSelectedStem] = useState<string | null>(null);
  const [isAnsweredStem, setIsAnsweredStem] = useState<boolean>(false);
  const [isCorrectStem, setIsCorrectStem] = useState<boolean>(false);
  
  const [currentAnswersFull, setCurrentAnswersFull] = useState<string[]>([]);
  const [selectedFullAnswer, setSelectedFullAnswer] = useState<string | null>(null);
  const [isAnsweredFull, setIsAnsweredFull] = useState<boolean>(false);
  const [isCorrectFull, setIsCorrectFull] = useState<boolean>(false);

  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);

  useEffect(() => {
    // Shuffle stems
    const shuffled = [...irregularStems].sort(() => Math.random() - 0.5);
    setTasks(shuffled);
    setCurrentIndex(0);
    resetQuestionState(shuffled[0]);
  }, []);

  const resetQuestionState = (task: IrregularVerbStem) => {
    if (!task) return;
    setStep(1);
    setSelectedStem(null);
    setIsAnsweredStem(false);
    setIsCorrectStem(false);
    setSelectedFullAnswer(null);
    setIsAnsweredFull(false);
    setIsCorrectFull(false);

    // Build alternative full answers
    const stemOptions = scrambleOptions(task.correctConjugation, task.verb);
    setCurrentAnswersFull(stemOptions);
  };

  const scrambleOptions = (correct: string, verb: string): string[] => {
    // Generate some believable wrong full conjugations
    const wrong1 = verb.toLowerCase() + "é"; // e.g. teneré
    const wrong2 = correct.replace("dr", "r"); // e.g. tenré, saliré -> salré
    const wrong3 = correct.slice(0, -1) + "ás"; // alter ending

    const raw = [correct, wrong1, wrong2, wrong3];
    // Deduplicate and filter, then shuffle
    const filtered = Array.from(new Set(raw)).slice(0, 4);
    return filtered.sort(() => Math.random() - 0.5);
  };

  // Stem choices options
  const getStemChoices = (correctStem: string): string[] => {
    const wrong1 = correctStem + "r";
    const wrong2 = correctStem.replace("dr", "r");
    const wrong3 = correctStem.slice(0, -1);
    const raw = [correctStem, wrong1, wrong2, wrong3, "tenr", "hacr", "dirr"];
    const unique = Array.from(new Set(raw)).filter(s => s !== "" && s !== correctStem).slice(0, 3);
    return [correctStem, ...unique].sort(() => Math.random() - 0.5);
  };

  const stemChoices = useMemo(() => {
    if (tasks.length === 0 || !tasks[currentIndex]) return [];
    return getStemChoices(tasks[currentIndex].stem);
  }, [tasks, currentIndex]);

  const handleStemChoice = (choice: string) => {
    if (isAnsweredStem) return;
    setSelectedStem(choice);
    setIsAnsweredStem(true);
    const correct = choice === tasks[currentIndex].stem;
    setIsCorrectStem(correct);
    if (correct) {
      setScore(s => s + 5);
      onAddXp(10);
    }
  };

  const handleFullConfirm = (choice: string) => {
    if (isAnsweredFull) return;
    setSelectedFullAnswer(choice);
    setIsAnsweredFull(true);
    const correct = choice === tasks[currentIndex].correctConjugation;
    setIsCorrectFull(correct);
    if (correct) {
      setScore(s => s + 10);
      onAddXp(15);
    }
  };

  const handleNext = () => {
    if (step === 1 && isCorrectStem) {
      // Go to step 2
      setStep(2);
    } else if (step === 1 && !isCorrectStem) {
      // Skip straight to next question since stem was wrong
      goToNextQuestion();
    } else {
      goToNextQuestion();
    }
  };

  const goToNextQuestion = () => {
    if (currentIndex + 1 >= tasks.length) {
      setFinished(true);
    } else {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      resetQuestionState(tasks[nextIdx]);
    }
  };

  const restart = () => {
    const shuffled = [...irregularStems].sort(() => Math.random() - 0.5);
    setTasks(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    resetQuestionState(shuffled[0]);
  };

  if (tasks.length === 0) return null;
  const currentTask = tasks[currentIndex];

  return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl border-2 border-slate-900 shadow-md overflow-hidden">
      {/* Game Head info */}
      <div className="bg-[#111827] border-b-2 border-slate-900 px-6 py-4 flex justify-between items-center text-white">
        <div>
          <span className="text-[10px] text-[#FF4B4B] font-black uppercase tracking-wider block">Խաղ 3: Անկանոնների Դարբնոց</span>
          <h3 className="text-sm font-black uppercase font-display text-slate-100">Կռեք անկանոնների հիմքերն ու ձևերը</h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Բայ՝ <span className="text-[#FF4B4B] font-black font-mono">{currentIndex + 1}/{tasks.length}</span>
          </div>
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            XP՝ <span className="text-[#FF4B4B] font-black font-mono">{score} XP</span>
          </div>
        </div>
      </div>

      {finished ? (
        <div className="p-8 text-center space-y-6">
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-[#FFF9F9] border-2 border-[#FFE4E4] text-[#FF4B4B] rounded-2xl flex items-center justify-center mx-auto shadow-sm"
          >
            <Award className="w-10 h-10" />
          </motion.div>
          <div className="space-y-2">
            <h4 className="text-xl font-black font-display uppercase tracking-tight text-slate-950 text-center">Գերազանց աշխատանք:</h4>
            <p className="text-sm text-[#4B5563] max-w-sm mx-auto font-medium">
              Դուք հաջողությամբ վերլուծեցիք իսպաներենի անկանոն բայերի փոփոխվող հիմքերը: Սա ամենադժվար թեմաներից մեկն է։
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-4 rounded-2xl border border-[#D1D5DB] max-w-sm mx-auto">
            <span className="text-[10px] uppercase font-black tracking-wider text-[#9CA3AF] block mb-1">Վաստակած միավորներ</span>
            <span className="text-2xl font-black font-mono text-[#FF4B4B]">+{score} XP</span>
          </div>

          <button
            onClick={restart}
            className="px-6 py-3 bg-black text-white hover:bg-[#FF4B4B] font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
            Խաղալ նորից
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-6">
          {/* Progress gauge */}
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-[#FF4B4B] h-full transition-all duration-300"
              style={{ width: `${((currentIndex) / tasks.length) * 100}%` }}
            />
          </div>

          {/* Verb Question card */}
          <div className="bg-gradient-to-br from-white to-[#FFF9F9] rounded-2xl p-6 border-2 border-[#D1D5DB] text-center space-y-2">
            <div className="bg-[#111827] text-white w-fit px-3 py-1 rounded-md text-[9px] font-black mx-auto mb-1 tracking-widest uppercase">
              ԱՆԿԱՆՈՆ ԲԱՅԻ ՎԵՐԼՈՒԾՈՒԹՅՈՒՆ
            </div>
            <h4 className="text-3xl font-black text-slate-955 capitalize font-display mt-2 uppercase">{currentTask.verb}</h4>
            <span className="text-xs text-[#6B7280] font-bold block">({currentTask.translation})</span>
          </div>

          {step === 1 ? (
            /* STEP 1: Stem chooser */
            <div className="space-y-4">
              <div className="text-xs uppercase font-black text-slate-400 tracking-wider text-center">
                Քայլ 1: Ո՞րն է բայի ճիշտ ապառնի <span className="text-[#FF4B4B]">հիմքը (stem)</span>:
              </div>

              <div className="grid grid-cols-2 gap-3">
                {stemChoices.map((choice) => {
                  const isSelected = selectedStem === choice;
                  let styleClass = "border-[#D1D5DB] bg-white text-slate-800 hover:bg-slate-50";

                  if (isAnsweredStem) {
                    if (choice === currentTask.stem) {
                      styleClass = "border-black bg-[#10B981] text-white font-black";
                    } else if (isSelected) {
                      styleClass = "border-black bg-[#FF4B4B] text-white font-black";
                    } else {
                      styleClass = "opacity-45 border-[#D1D5DB] bg-slate-50 text-slate-400 pointer-events-none";
                    }
                  }

                  return (
                    <button
                      key={choice}
                      disabled={isAnsweredStem}
                      onClick={() => handleStemChoice(choice)}
                      className={`p-3.5 rounded-xl border-2 font-display font-black text-xl text-center transition-all cursor-pointer ${styleClass}`}
                    >
                      {choice}-
                    </button>
                  );
                })}
              </div>

              {isAnsweredStem && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl border-2 text-xs leading-relaxed ${
                    isCorrectStem
                      ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                      : 'bg-[#FFF9F9] border-[#FF4B4B] text-[#9F1239]'
                  }`}
                >
                  <p className="font-extrabold uppercase tracking-wide">
                    {isCorrectStem ? "Ճիշտ է՛! ✦" : "Ո՛չ, սխալ հիմք ընտրվեց"}
                  </p>
                  <p className="mt-1 font-medium text-slate-700">
                    {isCorrectStem
                      ? `Այո՛, ${currentTask.verb} բայի հիմքն ապագայում դառնում է «${currentTask.stem}-»: Անցնենք խոնարհմանը։`
                      : `Ճիշտ պատասխանն էր «${currentTask.stem}-»: Առանց ճիշտ հիմքի հնարավոր չէ ճիշտ խոնարհել:`}
                  </p>

                  <button
                    onClick={handleNext}
                    className="mt-3 px-5 py-2.5 bg-black hover:bg-[#FF4B4B] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{isCorrectStem ? "Շարունակել խոնարհումը" : "Հաջորդ բայը"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </div>
          ) : (
            /* STEP 2: Conjugation confirm */
            <div className="space-y-4">
              <div className="text-xs uppercase font-black text-slate-400 tracking-wider text-center">
                Քայլ 2: Միացրեք հիմքը (<span className="font-bold text-[#FF4B4B]">{currentTask.stem}-</span>) դեմքին՝{' '}
                <span className="font-black text-slate-900 uppercase">{currentTask.pronoun}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentAnswersFull.map((ans) => {
                  const isSelected = selectedFullAnswer === ans;
                  let styleClass = "border-[#D1D5DB] bg-white text-slate-800 hover:bg-slate-50";

                  if (isAnsweredFull) {
                    if (ans === currentTask.correctConjugation) {
                      styleClass = "border-black bg-[#10B981] text-white font-black";
                    } else if (isSelected) {
                      styleClass = "border-black bg-[#FF4B4B] text-white font-black";
                    } else {
                      styleClass = "opacity-45 border-[#D1D5DB] bg-slate-50 text-slate-450 pointer-events-none";
                    }
                  }

                  return (
                    <button
                      key={ans}
                      disabled={isAnsweredFull}
                      onClick={() => handleFullConfirm(ans)}
                      className={`p-3.5 rounded-xl border-2 font-display text-sm font-black transition-all cursor-pointer ${styleClass}`}
                    >
                      {ans}
                    </button>
                  );
                })}
              </div>

              {isAnsweredFull && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl border-2 text-xs leading-relaxed ${
                    isCorrectFull
                      ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                      : 'bg-[#FFF9F9] border-[#FF4B4B] text-[#9F1239]'
                  }`}
                >
                  <p className="font-extrabold uppercase tracking-wide">
                    {isCorrectFull ? "Բացառիկ է! 🎉" : "Սխալ վերջավորություն"}
                  </p>
                  <p className="mt-1 font-medium text-slate-700">
                    {isCorrectFull
                      ? `Ճիշտ է։ ${currentTask.verb} բայը ${currentTask.pronoun} դեմքով դառնում է «${currentTask.correctConjugation}»:`
                      : `Ճիշտ ձևն էր՝ «${currentTask.correctConjugation}»:`}
                  </p>

                  <button
                    onClick={handleNext}
                    className="mt-3 px-5 py-2.5 bg-black hover:bg-[#FF4B4B] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Հաջորդ բայը</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
