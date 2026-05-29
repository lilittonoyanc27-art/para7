import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, BarChart2, CheckCircle, AlertTriangle, ArrowRight, RotateCw, Award } from 'lucide-react';
import { verbsRegular, verbsIrregular } from './data';
import { VerbConjugation } from './types';

interface GameConjugationProps {
  onAddXp: (amount: number) => void;
}

export default function GameConjugation({ onAddXp }: GameConjugationProps) {
  const [currentVerb, setCurrentVerb] = useState<VerbConjugation | null>(null);
  const [currentPronoun, setCurrentPronoun] = useState<string>('yo');
  const [selectedEnding, setSelectedEnding] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [questionCount, setQuestionCount] = useState<number>(1);
  const [streak, setStreak] = useState<number>(0);
  const [gameFinished, setGameFinished] = useState<boolean>(false);

  // Available pronoun options and their Armenian equivalents
  const pronounMap: { [key: string]: { arm: string; ending: string } } = {
    yo: { arm: "ես", ending: "-é" },
    tú: { arm: "դու", ending: "-ás" },
    él: { arm: "նա / Դուք", ending: "-á" },
    nosotros: { arm: "մենք", ending: "-emos" },
    vosotros: { arm: "դուք", ending: "-éis" },
    ellos: { arm: "նրանք / Դուք", ending: "-án" }
  };

  const pronouns = Object.keys(pronounMap);

  // Generate a random question
  const generateQuestion = () => {
    const list = Math.random() > 0.4 ? verbsRegular : verbsIrregular;
    const randomVerb = list[Math.floor(Math.random() * list.length)];
    const randomPronoun = pronouns[Math.floor(Math.random() * pronouns.length)];

    setCurrentVerb(randomVerb);
    setCurrentPronoun(randomPronoun);
    setSelectedEnding(null);
    setIsAnswered(false);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleEndingClick = (endingShort: string) => {
    if (isAnswered || !currentVerb) return;

    setSelectedEnding(endingShort);
    setIsAnswered(true);

    const suffixMap: { [key: string]: string } = {
      yo: "é",
      tú: "ás",
      él: "á",
      nosotros: "emos",
      vosotros: "éis",
      ellos: "án"
    };

    const targetEnding = suffixMap[currentPronoun];
    const correctFull = currentVerb.forms[currentPronoun as keyof typeof currentVerb.forms];
    const hasCorrectEnding = endingShort === targetEnding;

    if (hasCorrectEnding) {
      setIsCorrect(true);
      setScore(s => s + 10);
      setStreak(st => st + 1);
      onAddXp(15);
    } else {
      setIsCorrect(false);
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (questionCount >= 10) {
      setGameFinished(true);
    } else {
      setQuestionCount(qc => qc + 1);
      generateQuestion();
    }
  };

  const restartGame = () => {
    setScore(0);
    setQuestionCount(1);
    setStreak(0);
    setGameFinished(false);
    generateQuestion();
  };

  if (!currentVerb) return null;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-slate-900 shadow-md overflow-hidden">
      {/* Game Head info */}
      <div className="bg-[#111827] border-b-2 border-slate-900 px-6 py-4 flex justify-between items-center text-white">
        <div>
          <span className="text-[10px] text-[#FF4B4B] font-black uppercase tracking-wider block">Խաղ 1: Խոնարհման Միակցիչ</span>
          <h3 className="text-sm font-black uppercase font-display text-slate-100">Միացրեք ճիշտ վերջավորությունը</h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Հարց՝ <span className="text-[#FF4B4B] font-black font-mono">{questionCount}/10</span>
          </div>
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Միավոր՝ <span className="text-[#FF4B4B] font-black font-mono">{score} XP</span>
          </div>
        </div>
      </div>

      {gameFinished ? (
        <div className="p-8 text-center space-y-6">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 bg-[#FFF9F9] border-2 border-[#FFE4E4] text-[#FF4B4B] rounded-2xl flex items-center justify-center mx-auto shadow-sm"
          >
            <Award className="w-10 h-10" />
          </motion.div>
          <div className="space-y-2">
            <h4 className="text-xl font-black font-display uppercase tracking-tight text-slate-950">Խաղն Ավարտվեց:</h4>
            <p className="text-sm text-[#6B7280] font-medium max-w-sm mx-auto">
              Դուք հաջողությամբ պատասխանեցիք 10 հարցի և վաստակեցիք <strong className="text-[#FF4B4B] font-extrabold">{score} միավոր</strong>:
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-4 rounded-2xl max-w-sm mx-auto border border-[#D1D5DB] grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-[#9CA3AF]">Ճիշտ պատասխաններ</span>
              <span className="text-lg font-mono font-black text-slate-900 block">{score / 10} / 10</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-[#9CA3AF]">Վաստակած XP</span>
              <span className="text-lg font-mono font-black text-[#FF4B4B] block">+{score * 1.5} XP</span>
            </div>
          </div>

          <button
            onClick={restartGame}
            className="px-6 py-3 bg-black text-white hover:bg-[#FF4B4B] font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
            Խաղալ կրկին
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-6">
          {/* Progress bar */}
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-[#FF4B4B] h-full transition-all duration-300"
              style={{ width: `${(questionCount / 10) * 100}%` }}
            />
          </div>

          {/* Verb Display Prompt Card */}
          <div className="bg-gradient-to-br from-white to-[#FFF9F9] rounded-2xl p-6 border-2 border-[#D1D5DB] text-center relative overflow-hidden">
            {streak > 1 && (
              <div className="absolute right-4 top-4 bg-[#FFDADA] text-[#FF4B4B] text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 animate-bounce">
                <Sparkles className="w-3 h-3 text-[#FF4B4B] fill-[#FF4B4B]" />
                {streak}-ակ Ստրիք
              </div>
            )}

            <div className="bg-[#111827] text-white w-fit px-3 py-1 rounded-md text-[9px] font-black mx-auto mb-2 tracking-widest uppercase">
              {currentVerb.stems ? "ԱՆԿԱՆՈՆ" : "ԿԱՆՈՆԱՎՈՐ"} ԲԱՅ
            </div>

            <div className="text-3xl font-black text-slate-950 font-display uppercase tracking-wide">
              {currentVerb.infinitive}
            </div>
            <p className="text-xs text-[#6B7280] font-bold mt-1 uppercase tracking-wide">({currentVerb.translation})</p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white px-4 py-2 border border-[#D1D5DB] rounded-xl text-xs">
              <span className="text-[#6B7280] font-bold">Խոնարհել՝</span>
              <span className="font-black text-slate-950 uppercase font-mono">{currentPronoun}</span>
              <span className="text-slate-400 font-bold">({pronounMap[currentPronoun].arm})</span>
            </div>
          </div>

          {/* Ending buttons Grid */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block text-center">Ընտրեք ապառնիի վերջավորությունը</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['-é', '-ás', '-á', '-emos', '-éis', '-án'].map((ending) => {
                const cleanEnding = ending.replace('-', '');
                const isSelected = selectedEnding === cleanEnding;

                let btnStyle = "bg-slate-50 hover:bg-slate-100 border-[#D1D5DB] text-slate-800";
                if (isAnswered) {
                  if (isSelected) {
                    btnStyle = isCorrect
                      ? "bg-[#10B981] text-white border-black shadow-sm"
                      : "bg-[#FF4B4B] text-white border-black shadow-sm";
                  } else {
                    btnStyle = "opacity-40 pointer-events-none bg-slate-50 border-[#D1D5DB] text-slate-400";
                  }
                }

                return (
                  <button
                    key={ending}
                    onClick={() => handleEndingClick(cleanEnding)}
                    disabled={isAnswered}
                    className={`p-4 rounded-xl border-2 font-black font-display text-xl transition-all duration-150 transform hover:-translate-y-0.5 cursor-pointer ${btnStyle}`}
                  >
                    {ending}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instant feedback card */}
          <AnimatePresence mode="wait">
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-4 rounded-xl border-2 ${
                  isCorrect
                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                    : 'bg-[#FFF9F9] border-[#FF4B4B] text-[#9F1239]'
                }`}
              >
                <div className="flex gap-3">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#FF4B4B] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="text-sm font-extrabold uppercase tracking-tight">
                      {isCorrect ? "Հրաշալի՛ է" : "Գրեթե ստացվում էր"}
                    </div>
                    <p className="text-xs text-[#4B5563] mt-1.5 whitespace-pre-line font-medium leading-relaxed">
                      {isCorrect
                        ? `Ճիշտ է։ ${currentPronoun} դեմքով ապառնի ձևն է՝ `
                        : `Սխալ է։ ${currentPronoun} դեմքով ճիշտ ձևն էր՝ `}
                      <strong className="font-bold underline text-sm select-all">
                        {currentVerb.forms[currentPronoun as keyof typeof currentVerb.forms]}
                      </strong>
                      {!isCorrect && currentVerb.stems && (
                        `\n(Հիշիր՝ ${currentVerb.infinitive}-ն անկանոն է, նրա հիմքը դառնում է «${currentVerb.stems}»):`
                      )}
                    </p>

                    <button
                      onClick={handleNext}
                      className="mt-3 px-5 py-2.5 bg-black hover:bg-[#FF4B4B] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                      id="btn-next-question"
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
