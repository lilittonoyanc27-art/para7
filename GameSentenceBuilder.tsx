import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlignLeft, RotateCw, Sparkles, SpellCheck, RefreshCcw, ArrowRight } from 'lucide-react';
import { scrambledSentences } from './data';
import { ScrambledSentence } from './types';

interface GameSentenceBuilderProps {
  onAddXp: (amount: number) => void;
}

export default function GameSentenceBuilder({ onAddXp }: GameSentenceBuilderProps) {
  const [tasks, setTasks] = useState<ScrambledSentence[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [scrambledPool, setScrambledPool] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);

  useEffect(() => {
    // Shuffle tasks
    const shuffled = [...scrambledSentences].sort(() => Math.random() - 0.5);
    setTasks(shuffled);
    setCurrentIndex(0);
    loadTask(shuffled[0]);
  }, []);

  const loadTask = (task: ScrambledSentence) => {
    if (!task) return;
    // Shuffle word list
    const shuffledPool = [...task.spanishWords].sort(() => Math.random() - 0.5);
    setScrambledPool(shuffledPool);
    setSelectedWords([]);
    setIsAnswered(false);
    setIsCorrect(false);
  };

  const handleWordClickInPool = (word: string, index: number) => {
    if (isAnswered) return;
    
    // Add to workspace list
    setSelectedWords(prev => [...prev, word]);
    
    // Temporarily replace or remove from scrambledPool
    const newPool = [...scrambledPool];
    newPool.splice(index, 1);
    setScrambledPool(newPool);
  };

  const handleWordClickInWorkspace = (word: string, index: number) => {
    if (isAnswered) return;
    
    // Remove from workspace
    const newSelected = [...selectedWords];
    newSelected.splice(index, 1);
    setSelectedWords(newSelected);

    // Return back to pool list
    setScrambledPool(prev => [...prev, word]);
  };

  const handleClear = () => {
    if (isAnswered || !tasks[currentIndex]) return;
    loadTask(tasks[currentIndex]);
  };

  const handleCheck = () => {
    if (isAnswered || tasks.length === 0) return;

    const currentTask = tasks[currentIndex];
    
    // Compare selected order with correct order
    // Ensure all words are used or they match of correct count
    const correctStr = currentTask.correctOrder.join(' ').toLowerCase();
    const userStr = selectedWords.join(' ').toLowerCase();

    setIsAnswered(true);
    const correct = correctStr === userStr;
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 15);
      onAddXp(25);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= tasks.length) {
      setFinished(true);
    } else {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      loadTask(tasks[nextIdx]);
    }
  };

  const restart = () => {
    const shuffled = [...scrambledSentences].sort(() => Math.random() - 0.5);
    setTasks(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    loadTask(shuffled[0]);
  };

  if (tasks.length === 0) return null;
  const currentTask = tasks[currentIndex];

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-slate-900 shadow-md overflow-hidden">
      {/* Game Head info */}
      <div className="bg-[#111827] border-b-2 border-slate-900 px-6 py-4 flex justify-between items-center text-white">
        <div>
          <span className="text-[10px] text-[#FF4B4B] font-black uppercase tracking-wider block">Խաղ 5: Նախադասության Կառուցում</span>
          <h3 className="text-sm font-black uppercase font-display text-slate-100">Դասավորեք բառերը ճիշտ հերթականությամբ</h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Փուլ՝ <span className="text-[#FF4B4B] font-black font-mono">{currentIndex + 1}/{tasks.length}</span>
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
            <SpellCheck className="w-10 h-10" />
          </motion.div>
          <div className="space-y-2">
            <h4 className="text-xl font-black font-display uppercase tracking-tight text-slate-950">Բացառիկ արդյունք!</h4>
            <p className="text-sm text-[#4B5563] max-w-sm mx-auto font-medium">
              Դուք հաջողությամբ կառուցեցիք բոլոր իսպաներեն ապառնի նախադասությունները: Շարահերթությունը հիմա ձեզ համար շատ պարզ է։
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-4 rounded-2xl border border-[#D1D5DB] max-w-sm mx-auto">
            <span className="text-[10px] uppercase font-black tracking-wider text-[#9CA3AF] block mb-1">Ստացված գիտելիք XP</span>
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
          {/* Progress loader */}
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-[#FF4B4B] h-full transition-all duration-300"
              style={{ width: `${((currentIndex) / tasks.length) * 100}%` }}
            />
          </div>

          {/* Prompt card with Armenian Translation */}
          <div className="bg-gradient-to-br from-white to-[#FFF9F9] rounded-2xl p-6 border-2 border-[#D1D5DB] text-center space-y-1">
            <span className="text-[10px] uppercase font-black text-[#FF4B4B] tracking-wider block">ԿԱՌՈՒՑԵՔ ՍԱ ԻՍՊԱՆԵՐԵՆՈՎ</span>
            <h4 className="text-base font-black text-slate-950 tracking-tight leading-snug">{currentTask.armenianTranslation}</h4>
          </div>

          {/* Active Workspace: Selected Words */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Աշխատանքային սեղան (Workspace)</label>
            <div className="min-h-16 p-3 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 flex flex-wrap gap-2 items-center">
              {selectedWords.length === 0 ? (
                <span className="text-xs text-[#6B7280] font-semibold italic mx-auto">Կտտացրեք ներքևի բառերի վրա՝ նախադասությունը հավաքելու համար</span>
              ) : (
                selectedWords.map((word, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    onClick={() => handleWordClickInWorkspace(word, idx)}
                    className="px-4 py-2 bg-white border-2 border-slate-900 text-slate-950 font-display text-xs font-black rounded-xl hover:bg-[#FFF9F9] hover:border-[#FF4B4B] transition-all cursor-pointer shadow-3xs"
                  >
                    {word}
                  </motion.button>
                ))
              )}
            </div>
          </div>

          {/* Shuffled pool of click words */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Բառախումբ (Pool)</label>
            <div className="p-3 bg-white rounded-2xl border border-[#D1D5DB] flex flex-wrap gap-2 justify-center">
              {scrambledPool.length === 0 && selectedWords.length > 0 ? (
                <span className="text-xs text-slate-500 font-semibold py-2">Բոլոր բառերն օգտագործված են։ Կտտացրեք «ստուգել»:</span>
              ) : (
                scrambledPool.map((word, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleWordClickInPool(word, idx)}
                    disabled={isAnswered}
                    className="px-4 py-2 bg-[#FFF9F9] border-2 border-[#FFE4E4] hover:border-black text-slate-900 font-display text-xs font-black rounded-xl hover:bg-white transition-all active:scale-95 shadow-3xs cursor-pointer"
                  >
                    {word}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Workspace command triggers */}
          <div className="flex gap-3 justify-end">
            <button
              onClick={handleClear}
              disabled={isAnswered || selectedWords.length === 0}
              className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-slate-500 hover:text-slate-800 bg-slate-100 border border-[#D1D5DB] disabled:opacity-30 transition-all flex items-center gap-1 cursor-pointer"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Մաքրել
            </button>
            <button
              onClick={handleCheck}
              disabled={isAnswered || selectedWords.length === 0}
              className="px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-black hover:bg-[#FF4B4B] border-2 border-black disabled:opacity-30 transition-all shadow-xs cursor-pointer"
              id="btn-check-sentence"
            >
              Ստուգել
            </button>
          </div>

          {/* Instant Evaluation results block */}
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
                <div className="flex gap-3">
                  <SpellCheck className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-black block uppercase tracking-wide">
                      {isCorrect ? "✓ ՃԻՇՏ Է!" : "✘ ՍԽԱԼ Է, բայց խրախուսելի է փորձը"}
                    </span>
                    <p className="text-xs text-slate-700 mt-1 font-semibold leading-relaxed">
                      {isCorrect
                        ? `Հիանալի՛ է! Դուք ճիշտ հերթականությամբ կառուցեցիք նախադասությունը:`
                        : `Փորձիր նորից: Ճիշտ շարահերթությունն էր՝ « ${currentTask.correctOrder.join(' ')} »`}
                    </p>

                    <button
                      onClick={handleNext}
                      className="mt-3 px-5 py-2.5 bg-black hover:bg-[#FF4B4B] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Շարունակել</span>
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
