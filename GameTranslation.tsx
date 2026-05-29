import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, CheckCircle, Sparkles, AlertCircle, RotateCcw, HelpCircle } from 'lucide-react';
import { matchingPairs } from './data';
import { MatchingPair } from './types';

interface GameTranslationProps {
  onAddXp: (amount: number) => void;
}

interface CardItem {
  id: string;
  text: string;
  language: 'spanish' | 'armenian';
  pairId: string;
}

export default function GameTranslation({ onAddXp }: GameTranslationProps) {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selectedSpanish, setSelectedSpanish] = useState<CardItem | null>(null);
  const [selectedArmenian, setSelectedArmenian] = useState<CardItem | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongMatchIds, setWrongMatchIds] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [rounds, setRounds] = useState<number>(1);
  const [gameCompleted, setGameCompleted] = useState<boolean>(false);

  // Initialize a round with 6 random matching pairs
  const initRound = () => {
    // Shuffle and pick 6 random pairs from database
    const shuffledPairs = [...matchingPairs].sort(() => Math.random() - 0.5);
    const selectedPairs = shuffledPairs.slice(0, 6);

    const spanishCards: CardItem[] = selectedPairs.map((p) => ({
      id: `es-${p.id}`,
      text: p.spanish,
      language: 'spanish',
      pairId: p.id
    }));

    const armenianCards: CardItem[] = selectedPairs.map((p) => ({
      id: `hy-${p.id}`,
      text: p.armenian,
      language: 'armenian',
      pairId: p.id
    }));

    // Shuffle the individual sets so they aren't parallel
    const allCardsMerged = [...spanishCards, ...armenianCards].sort(() => Math.random() - 0.5);

    setCards(allCardsMerged);
    setMatchedIds([]);
    setWrongMatchIds([]);
    setSelectedSpanish(null);
    setSelectedArmenian(null);
  };

  useEffect(() => {
    initRound();
  }, []);

  const handleCardClick = (card: CardItem) => {
    if (matchedIds.includes(card.pairId) || wrongMatchIds.includes(card.id)) return;

    if (card.language === 'spanish') {
      if (selectedSpanish?.id === card.id) {
        setSelectedSpanish(null); // Deselect
      } else {
        setSelectedSpanish(card);
      }
    } else {
      if (selectedArmenian?.id === card.id) {
        setSelectedArmenian(null); // Deselect
      } else {
        setSelectedArmenian(card);
      }
    }
  };

  // Evaluate matching when both are selected
  useEffect(() => {
    if (selectedSpanish && selectedArmenian) {
      if (selectedSpanish.pairId === selectedArmenian.pairId) {
        // Success
        const matchPairId = selectedSpanish.pairId;
        setMatchedIds((prev) => [...prev, matchPairId]);
        setScore((s) => s + 20);
        onAddXp(20);
        setSelectedSpanish(null);
        setSelectedArmenian(null);
      } else {
        // Failed Match - trigger red highlight briefly
        const faultyIds = [selectedSpanish.id, selectedArmenian.id];
        setWrongMatchIds(faultyIds);

        const currentSpanish = selectedSpanish;
        const currentArmenian = selectedArmenian;

        setSelectedSpanish(null);
        setSelectedArmenian(null);

        setTimeout(() => {
          setWrongMatchIds([]);
        }, 1000);
      }
    }
  }, [selectedSpanish, selectedArmenian]);

  // Check if all 6 matched in this round
  useEffect(() => {
    if (cards.length > 0 && matchedIds.length === 6) {
      if (rounds >= 3) {
        setGameCompleted(true);
      } else {
        setTimeout(() => {
          setRounds((r) => r + 1);
          initRound();
        }, 1200);
      }
    }
  }, [matchedIds, cards]);

  const restartAll = () => {
    setRounds(1);
    setScore(0);
    setGameCompleted(false);
    initRound();
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border-2 border-slate-900 shadow-md overflow-hidden">
      {/* Game Head info */}
      <div className="bg-[#111827] border-b-2 border-slate-900 px-6 py-4 flex justify-between items-center text-white">
        <div>
          <span className="text-[10px] text-[#FF4B4B] font-black uppercase tracking-wider block">Խաղ 2: Թարգմանության Զույգեր</span>
          <h3 className="text-sm font-black uppercase font-display text-slate-100">Միացրեք իսպաներեն և հայերեն զույգերը</h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Փուլ՝ <span className="text-[#FF4B4B] font-black font-mono">{rounds}/3</span>
          </div>
          <div className="bg-black px-3 py-1.5 rounded-lg border border-slate-800 font-bold">
            Միավոր՝ <span className="text-[#FF4B4B] font-black font-mono">{score} XP</span>
          </div>
        </div>
      </div>

      {gameCompleted ? (
        <div className="p-8 text-center space-y-6">
          <motion.div
            initial={{ scale: 0.8, rotate: 15 }}
            animate={{ scale: 1, rotate: 0 }}
            className="w-20 h-20 bg-[#FFF9F9] border-2 border-[#FFE4E4] text-[#FF4B4B] rounded-2xl flex items-center justify-center mx-auto shadow-sm"
          >
            <Sparkles className="w-10 h-10" />
          </motion.div>
          <div className="space-y-2">
            <h4 className="text-xl font-black font-display uppercase tracking-tight text-slate-950">Շնորհավորո՜ւմ ենք</h4>
            <p className="text-sm text-[#4B5563] max-w-sm mx-auto font-medium">
              Դուք անցաք բոլոր հնարավոր 3 զուգորդման փուլերը և վարժ տիրապետում եք հիմնական ապառնի նախադասությունների թարգմանությանը։
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-4 rounded-2xl border border-[#D1D5DB] max-w-sm mx-auto">
            <span className="text-[10px] uppercase font-black tracking-wider text-[#9CA3AF] block mb-1">Ընդհանուր հավաքած XP</span>
            <span className="text-2xl font-black font-mono text-[#FF4B4B]">+{score} XP</span>
          </div>

          <button
            onClick={restartAll}
            className="px-6 py-3 bg-black text-white hover:bg-[#FF4B4B] font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Խաղալ նորից
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-5">
          {/* Instructions */}
          <div className="bg-[#ECFDF5] border-2 border-[#10B981] text-[#065F46] rounded-2xl p-4 flex items-start gap-2.5 text-xs">
            <HelpCircle className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold uppercase block mb-1">ԻՆՉՊԵՍ ԽԱՂԱԼ.</span>
              <p className="font-semibold leading-relaxed">Նախ ընտրեք իսպաներեն (սպիտակ) քարտերից մեկը, ապա գտեք դրա ճիշտ թարգմանությամբ հայերեն (բաց մոխրագույն) քարտը: Ճիշտ գուշակած զույգերը կանհետանան։</p>
            </div>
          </div>

          {/* Grid Layout Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {cards.map((card) => {
              const isMatched = matchedIds.includes(card.pairId);
              const isSelected = selectedSpanish?.id === card.id || selectedArmenian?.id === card.id;
              const isWrong = wrongMatchIds.includes(card.id);

              let cardStyle = "border-[#D1D5DB] bg-white text-slate-900";
              if (card.language === 'armenian') {
                cardStyle = "border-[#D1D5DB] bg-slate-50 text-slate-800";
              }

              if (isSelected) {
                cardStyle = "border-black bg-[#FFF9F9] text-[#FF4B4B] border-2 ring-2 ring-[#FF4B4B]";
              }

              if (isWrong) {
                cardStyle = "border-black bg-[#FF4B4B] text-white font-black animate-shake";
              }

              if (isMatched) {
                cardStyle = "border-transparent bg-slate-100 text-slate-400 pointer-events-none line-through opacity-45";
              }

              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card)}
                  disabled={isMatched || isWrong}
                  className={`h-24 p-3 rounded-2xl border-2 text-xs font-black tracking-tight leading-snug transition-all flex items-center justify-center text-center shadow-sm active:scale-95 cursor-pointer ${cardStyle}`}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider font-semibold block opacity-60">
                      {isMatched ? "✓ ԼՈՒԾՎԱԾ" : card.language === 'spanish' ? "ESP" : "ARM"}
                    </span>
                    <span className="block font-sans font-black uppercase text-[11px] leading-tight">{card.text}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick round stats bar */}
          <div className="flex justify-between text-[11px] font-black uppercase tracking-wider text-slate-400 px-2 pt-3 border-t border-slate-200">
            <span>Գտնված զույգեր՝ {matchedIds.length} / 6</span>
            <span>Կարող եք դիտել տեսության բաժինը օգնության համար</span>
          </div>
        </div>
      )}
    </div>
  );
}
