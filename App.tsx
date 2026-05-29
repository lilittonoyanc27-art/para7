import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, BookOpen, Gamepad2, Settings, RefreshCw, Flame, Award, Sliders, Play, ArrowLeft } from 'lucide-react';

// Components
import GrammarSection from './GrammarSection';
import GameConjugation from './GameConjugation';
import GameTranslation from './GameTranslation';
import GameIrregular from './GameIrregular';
import GameSimpleVsIrA from './GameSimpleVsIrA';
import GameSentenceBuilder from './GameSentenceBuilder';
import GameQuiz from './GameQuiz';

export default function App() {
  const [activeTab, setActiveTab] = useState<'study' | 'games'>('study');
  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('aparni_xp');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [completedPoints, setCompletedPoints] = useState<number[]>(() => {
    const saved = localStorage.getItem('aparni_completed_points');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeGameId, setActiveGameId] = useState<number | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('aparni_xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('aparni_completed_points', JSON.stringify(completedPoints));
  }, [completedPoints]);

  const addXp = (amount: number) => {
    setXp((prev) => prev + amount);
  };

  const handleToggleCompletePoint = (id: number) => {
    setCompletedPoints((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        // First completion gives +15 XP bonus!
        addXp(15);
        return [...prev, id];
      }
    });
  };

  // Determine user level from XP
  const levelClass = () => {
    if (xp < 100) return { name: "Նորեկ (Principiante)", badge: "🌱", color: "text-[#6B7280] bg-white border-[#D1D5DB]" };
    if (xp < 350) return { name: "Սիրողական (Intermedio)", badge: "⚡", color: "text-[#FF4B4B] bg-[#FFF9F9] border-[#FFE4E4]" };
    if (xp < 750) return { name: "Առաջադեմ (Avanzado)", badge: "🛡️", color: "text-indigo-600 bg-indigo-50/50 border-indigo-200" };
    return { name: "Իսպանախոս Գիտակ (Futuro Experto)", badge: "👑", color: "text-amber-700 bg-amber-50 border-amber-200" };
  };

  const currentLevel = levelClass();

  // Games definitions list
  const gamesList = [
    {
      id: 1,
      title: "Խոնարհման Միակցիչ",
      spanishTitle: "Conectador de Conjugación",
      desc: "Մարզեք կանոնավոր և անկանոն բայերի վերջավորությունները բոլոր դեմքերով:",
      difficulty: "Հեշտ",
      difficultyColor: "bg-[#D1FAE5] text-[#065F5F] text-[10px]",
      xpReward: "15 XP / ճիշտ",
      icon: "⚡"
    },
    {
      id: 2,
      title: "Թարգմանության Զույգեր",
      spanishTitle: "Parejas de Traducción",
      desc: "Միացրեք իսպաներեն ապառնի նախադասություններն իրենց հայերեն թարգմանությունների հետ:",
      difficulty: "Հեշտ",
      difficultyColor: "bg-[#D1FAE5] text-[#065F5F] text-[10px]",
      xpReward: "20 XP / զույգ",
      icon: "🧩"
    },
    {
      id: 3,
      title: "Անկանոնների Դարբնոց",
      spanishTitle: "Forja de Irregulares",
      desc: "Հատուկ խաղ անկանոն հիմքերի (tener -> tendr-, decir -> dir-) հետազոտման համար:",
      difficulty: "Միջին",
      difficultyColor: "bg-[#FEF3C7] text-[#92400E] text-[10px]",
      xpReward: "15-25 XP",
      icon: "⚒️"
    },
    {
      id: 4,
      title: "Պարզ թե՞ Մոտ Ապագա",
      spanishTitle: "Futuro Simple vs Ir a",
      desc: "Տարբերե՛ք, թե երբ է օգտագործվում Futuro Simple-ը, և երբ՝ մոտ ապագան:",
      difficulty: "Միջին",
      difficultyColor: "bg-[#FEF3C7] text-[#92400E] text-[10px]",
      xpReward: "15 XP",
      icon: "⚖️"
    },
    {
      id: 5,
      title: "Նախադասության Կառուցում",
      spanishTitle: "Construcción de Frases",
      desc: "Դասավորեք խառնված բառերը ճիշտ հերթականությամբ՝ իսպաներեն խոսք ստանալու համար:",
      difficulty: "Դժվար",
      difficultyColor: "bg-[#FFE4E6] text-[#9F1239] text-[10px]",
      xpReward: "25 XP",
      icon: "✍️"
    },
    {
      id: 6,
      title: "Գերազանցության Թեստ-Քննություն",
      spanishTitle: "Examen de Excelencia",
      desc: "10-հարցանոց լիակատար քննություն: Գերազանց անցնելու դեպքում ստացեք պատվավոր վկայական:",
      difficulty: "Փորձագետ",
      difficultyColor: "bg-[#F3E8FF] text-[#6B21A8] text-[10px]",
      xpReward: "200 XP BONUS",
      icon: "🎓"
    }
  ];

  const handleResetProgress = () => {
    if (window.confirm("Ցանկանո՞ւմ եք ջնջել ձեր ողջ պրոգրեսն ու XP միավորները և սկսել սկզբից:")) {
      setXp(0);
      setCompletedPoints([]);
      setActiveGameId(null);
      localStorage.clear();
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-[#1A1A1A] font-sans antialiased" id="main_aparni_app">
      {/* PERSISTENT HEADER BAR */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#D1D5DB] shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo element with Geometric Balance details */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF4B4B] rounded-lg flex items-center justify-center font-bold font-display text-white shadow-sm shrink-0">ES</div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-900 flex items-center gap-1.5 leading-none uppercase font-display">
                Aparni <span className="text-[#FF4B4B] font-extrabold text-[10px] uppercase font-sans tracking-widest bg-[#FFDADA] border border-[#FFE4E4] px-1.5 py-0.5 rounded-md">Futuro</span>
              </h1>
              <p className="text-[10px] text-[#6B7280] font-semibold tracking-widest uppercase mt-1">Ապառնի Ժամանակի Ուսուցում</p>
            </div>
          </div>

          {/* User Achievements dashboard statistics */}
          <div className="flex items-center gap-3">
            {/* Level label */}
            <div className={`hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-semibold ${currentLevel.color}`}>
              <span>{currentLevel.badge}</span>
              <span>{currentLevel.name}</span>
            </div>

            {/* Flame/Streak Score */}
            <div className="bg-[#111827] text-white px-3.5 py-1.5 rounded-xl flex items-center gap-2 border border-slate-700 shadow-sm" title="Ձեր կուտակած փորձի միավորները">
              <Flame className="w-4 h-4 text-[#FF4B4B] fill-[#FF4B4B] animate-pulse" />
              <div className="text-xs font-mono font-black">
                {xp} <span className="text-slate-400 font-medium text-[10px]">XP</span>
              </div>
            </div>

            {/* Reset helper */}
            <button
              onClick={handleResetProgress}
              className="p-2 text-slate-400 hover:text-[#FF4B4B] hover:bg-[#FFF9F9] rounded-lg transition-all"
              title="Մաքրել պրոգրեսը"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* NAVIGATION TABS FOR MOBILE AND DESKTOP */}
      <nav className="max-w-7xl mx-auto px-4 pt-6">
        <div className="bg-white p-1.5 rounded-2xl border border-[#D1D5DB] flex gap-2 shadow-sm max-w-sm">
          <button
            onClick={() => { setActiveTab('study'); setActiveGameId(null); }}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase font-display tracking-wider transition-all flex items-center justify-center gap-2 ${
              activeTab === 'study'
                ? 'bg-[#FF4B4B] text-white shadow-sm'
                : 'text-[#6B7280] hover:text-black hover:bg-slate-50'
            }`}
            id="nav-tab-study"
          >
            <BookOpen className="w-4 h-4" />
            Տեսություն & Կանոններ
          </button>
          <button
            onClick={() => setActiveTab('games')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase font-display tracking-wider transition-all flex items-center justify-center gap-2 ${
              activeTab === 'games'
                ? 'bg-[#FF4B4B] text-white shadow-sm'
                : 'text-[#6B7280] hover:text-black hover:bg-slate-50'
            }`}
            id="nav-tab-games"
          >
            <Gamepad2 className="w-4 h-4" />
            Խաղեր & Թեստեր
          </button>
        </div>
      </nav>

      {/* CORE CONTENT LAYOUT SWITCHER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'study' ? (
          /* Render detailed interactive handbook */
          <GrammarSection
            completedPoints={completedPoints}
            toggleCompletePoint={handleToggleCompletePoint}
          />
        ) : (
          /* GAMES TAB ARCHITECTURE */
          <div className="space-y-6">
            
            {activeGameId === null ? (
              /* IF NO ACTIVE GAME IS PLAYING, RENDER SELECTION SCREEN */
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#D1D5DB]">
                  <h2 className="text-xl font-black text-slate-950 uppercase font-display flex items-center gap-2">
                    <Trophy className="text-[#FF4B4B] w-5 h-5" />
                    Իսպաներենի Ապառնիի Խաղադաշտ (Salón de Juegos)
                  </h2>
                  <p className="text-sm text-[#6B7280] mt-1 max-w-2xl font-medium">
                    Ընտրեք ստորև նշված 6 յուրահատուկ ուսուցողական խաղերից որևէ մեկը: Խաղալով դուք ամրապնդում եք քերականական կանոնները, անկանոն հիմքերը և վաստակում <span className="text-[#FF4B4B] font-bold">XP</span>:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gamesList.map((g) => (
                    <motion.div
                      key={g.id}
                      whileHover={{ y: -3 }}
                      className="bg-white border border-[#D1D5DB] rounded-3xl p-6 flex flex-col justify-between hover:border-black hover:shadow-sm transition-all cursor-pointer group"
                      onClick={() => setActiveGameId(g.id)}
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-3xl bg-[#F3F4F6] w-12 h-12 rounded-2xl flex items-center justify-center border border-[#D1D5DB]">
                            {g.icon}
                          </span>
                          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${g.difficultyColor}`}>
                            {g.difficulty}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-md font-black text-slate-900 group-hover:text-[#FF4B4B] uppercase tracking-tight font-display transition-colors">
                            {g.title}
                          </h3>
                          <span className="text-[10px] text-slate-450 font-mono font-bold block mt-0.5">
                            {g.spanishTitle}
                          </span>
                          <p className="text-xs text-[#6B7280] leading-relaxed mt-2.5 font-medium">
                            {g.desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1.5 uppercase font-mono">
                          {g.xpReward}
                        </span>
                        
                        <button
                          className="px-5 py-2.5 bg-black text-white hover:bg-[#FF4B4B] group-hover:bg-[#FF4B4B] rounded-xl text-xs font-black uppercase transition-all flex items-center gap-1"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          Խաղալ
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              /* A GAME IS SELECTED & ACTIVELY PLAYED: RENDER DETAILED GAME SHELL */
              <div className="space-y-4">
                {/* Back Link button */}
                <button
                  onClick={() => setActiveGameId(null)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#1A1A1A] hover:text-white hover:bg-black font-black uppercase tracking-wider bg-white px-5 py-2.5 rounded-xl border-2 border-black transition-all shadow-sm"
                  id="btn-back-to-arena"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Վերադառնալ խաղերի ցանկ
                </button>

                {/* Render the specific selected active game */}
                <div className="py-2">
                  {activeGameId === 1 && <GameConjugation onAddXp={addXp} />}
                  {activeGameId === 2 && <GameTranslation onAddXp={addXp} />}
                  {activeGameId === 3 && <GameIrregular onAddXp={addXp} />}
                  {activeGameId === 4 && <GameSimpleVsIrA onAddXp={addXp} />}
                  {activeGameId === 5 && <GameSentenceBuilder onAddXp={addXp} />}
                  {activeGameId === 6 && <GameQuiz onAddXp={addXp} />}
                </div>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Humble Footer section */}
      <footer className="mt-20 border-t border-[#D1D5DB] py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs text-[#6B7280] font-medium">
            Aparni Futuro — Իսպաներենի ապառնի ժամանակի ուսուցման աջակից հայախոսների համար։
          </p>
          <p className="text-[10px] text-[#9CA3AF] font-mono tracking-wider">
            Created in 2026. Keep learning Spanish every day! ¡Hasta luego!
          </p>
        </div>
      </footer>
    </div>
  );
}
