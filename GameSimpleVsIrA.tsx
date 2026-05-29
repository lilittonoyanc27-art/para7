import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, CheckCircle, RotateCw, Sparkles, Sliders, ArrowRight, BookOpen } from 'lucide-react';
import { sortingTasks } from './data';
import { SortingTask } from './types';

interface GameSimpleVsIrAProps {
  onAddXp: (amount: number) => void;
}

export default function GameSimpleVsIrA({ onAddXp }: GameSimpleVsIrAProps) {
  const [tasks, setTasks] = useState<SortingTask[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedType, setSelectedType] = useState<'simple' | 'ira' | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);

  useEffect(() => {
    // Shuffle classification tasks
    const shuffled = [...sortingTasks].sort(() => Math.random() - 0.5);
    setTasks(shuffled);
    setCurrentIndex(0);
    setSelectedType(null);
    setIsAnswered(false);
  }, []);

  const handleChoice = (type: 'simple' | 'ira') => {
    if (isAnswered) return;
    setSelectedType(type);
    setIsAnswered(true);

    const correct = type === tasks[currentIndex].type;
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 10);
      onAddXp(15);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= tasks.length) {
      setFinished(true);
    } else {
      setCurrentIndex(i => i + 1);
      setSelectedType(null);
      setIsAnswered(false);
    }
  };

  const restart = () => {
    const shuffled = [...sortingTasks].sort(() => Math.random() - 0.5);
    setTasks(shuffled);
    setCurrentIndex(0);
    setSelectedType(null);
    setIsAnswered(false);
    setScore(0);
    setFinished(false);
  };

  if (tasks.length === 0) return null;
  const currentTask = tasks[currentIndex];

  return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl border-2 border-slate-900 shadow-md overflow-hidden">
      {/* Game Head info */}
      <div className="bg-[#111827] border-b-2 border-slate-900 px-6 py-4 flex justify-between items-center text-white">
        <div>
          <span className="text-[10px] text-[#FF4B4B] font-black uppercase tracking-wider block">Խաղ 4: Պարզ թե՞ Մոտ Ապագա</span>
          <h3 className="text-sm font-black uppercase font-display text-slate-100">Դասակարգեք ապագայի կառույցները</h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Առաջադրանք՝ <span className="text-[#FF4B4B] font-black font-mono">{currentIndex + 1}/{tasks.length}</span>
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
            <Sliders className="w-10 h-10" />
          </motion.div>
          <div className="space-y-2">
            <h4 className="text-xl font-black font-display uppercase tracking-tight text-slate-950">Հրաշալի դասակարգում!</h4>
            <p className="text-sm text-[#4B5563] max-w-sm mx-auto font-medium">
              Դուք հաջողությամբ սովորեցիք տարբերել Futuro Simple-ը (կանխատեսում, ընդհանուր) և Ir a + infinitivo-ն (մոտ ապագա, պլանավորված):
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-4 rounded-2xl border border-[#D1D5DB] max-w-sm mx-auto">
            <span className="text-[10px] uppercase font-black tracking-wider text-[#9CA3AF] block mb-1">Սովորած գիտելիք XP</span>
            <span className="text-2xl font-black font-mono text-[#FF4B4B]">+{score} XP</span>
          </div>

          <button
            onClick={restart}
            className="px-6 py-3 bg-black text-white hover:bg-[#FF4B4B] font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
            Սկսել նորից
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-6">
          {/* Progress bar */}
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-[#FF4B4B] h-full transition-all duration-300"
              style={{ width: `${((currentIndex) / tasks.length) * 100}%` }}
            />
          </div>

          {/* Prompt card */}
          <div className="bg-gradient-to-br from-white to-[#FFF9F9] rounded-2xl p-6 border-2 border-[#D1D5DB] text-center space-y-2">
            <span className="text-[10px] uppercase font-black tracking-wider text-[#FF4B4B] block">ՎԵՐԼՈՒԾԵՔ ՆԱԽԱԴԱՍՈՒԹՅՈՒՆԸ</span>
            <blockquote className="text-xl font-black text-slate-950 tracking-tight leading-snug font-display mt-2 uppercase">
              « {currentTask.sentence} »
            </blockquote>
            <p className="text-xs text-[#6B7280] font-bold block mt-1">
              <span className="font-extrabold uppercase text-[#9CA3AF] mr-1">Հայերեն՝</span> {currentTask.armenian}
            </p>
          </div>

          {/* Classification Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Ir a column option button */}
            <button
              onClick={() => handleChoice('ira')}
              disabled={isAnswered}
              className={`p-5 rounded-2xl border-2 text-left transition-all h-38 flex flex-col justify-between cursor-pointer ${
                isAnswered
                  ? currentTask.type === 'ira'
                    ? 'border-black bg-[#10B981] text-white font-black'
                    : selectedType === 'ira'
                      ? 'border-black bg-[#FF4B4B] text-white font-black'
                      : 'border-[#D1D5DB] bg-slate-50 opacity-45 text-slate-400 pointer-events-none'
                  : 'border-[#D1D5DB] bg-white hover:border-black text-slate-850 hover:bg-[#FFF9F9]'
              }`}
            >
              <div>
                <span className={`text-[9px] uppercase font-black tracking-wider block mb-1 ${isAnswered && (currentTask.type === 'ira' || selectedType === 'ira') ? 'text-white' : 'text-[#FF4B4B]'}`}>ՄՈՏ ԱՊԱԳԱ</span>
                <span className="text-base font-black font-display block uppercase">Ir a + infinitivo</span>
              </div>
              <p className={`text-[11px] leading-snug mt-2 font-medium ${isAnswered && (currentTask.type === 'ira' || selectedType === 'ira') ? 'text-[#E5E7EB]' : 'text-[#4B5563]'}`}>
                Պլանավորված, խոսակցական կամ շատ մոտ ապագա։
              </p>
            </button>

            {/* Futuro Simple option button */}
            <button
              onClick={() => handleChoice('simple')}
              disabled={isAnswered}
              className={`p-5 rounded-2xl border-2 text-left transition-all h-38 flex flex-col justify-between cursor-pointer ${
                isAnswered
                  ? currentTask.type === 'simple'
                    ? 'border-black bg-[#10B981] text-white font-black'
                    : selectedType === 'simple'
                      ? 'border-black bg-[#FF4B4B] text-white font-black'
                      : 'border-[#D1D5DB] bg-slate-50 opacity-45 text-slate-400 pointer-events-none'
                  : 'border-[#D1D5DB] bg-white hover:border-black text-slate-850 hover:bg-[#FFF9F9]'
              }`}
            >
              <div>
                <span className={`text-[9px] uppercase font-black tracking-wider block mb-1 ${isAnswered && (currentTask.type === 'simple' || selectedType === 'simple') ? 'text-white' : 'text-[#FF4B4B]'}`}>ՊԱՐԶ ԱՊԱՌՆԻ</span>
                <span className="text-base font-black font-display block uppercase">Futuro Simple</span>
              </div>
              <p className={`text-[11px] leading-snug mt-2 font-medium ${isAnswered && (currentTask.type === 'simple' || selectedType === 'simple') ? 'text-[#E5E7EB]' : 'text-[#4B5563]'}`}>
                Ընդհանուր ապագա, խոստումներ, կանխատեսումներ կամ եղանակ։
              </p>
            </button>
          </div>

          {/* Informative Explanation area */}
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
                  <BookOpen className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-black block uppercase tracking-wide">
                      {isCorrect ? "✓ ՃԻՇՏ Է!" : "✘ ՍԽԱԼ Է, բայց սովորենք պատճառը:"}
                    </span>
                    <p className="text-xs text-slate-700 mt-1 font-semibold leading-relaxed">
                      {currentTask.explanation}
                    </p>

                    <button
                      onClick={handleNext}
                      className="mt-3 px-5 py-2.5 bg-black hover:bg-[#FF4B4B] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Հաջորդը</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Helpful Tip note */}
          <p className="text-[11px] text-center text-slate-400 font-bold italic">
            Ուշադրություն դարձրեք նախադասության ժամանակային բանալի բառերին (esta noche, el próximo año...):
          </p>
        </div>
      )}
    </div>
  );
}
