import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, BookOpen, Check, Star, RefreshCw, Layers, Sparkles, AlertCircle } from 'lucide-react';
import { grammarPoints, verbsRegular, verbsIrregular } from './data';
import { GrammarPoint } from './types';

interface GrammarSectionProps {
  completedPoints: number[];
  toggleCompletePoint: (id: number) => void;
}

export default function GrammarSection({ completedPoints, toggleCompletePoint }: GrammarSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hideCompleted, setHideCompleted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'text' | 'tables'>('text');

  // Categories translation and indicators
  const categories = [
    { key: 'all', name: 'Բոլորը (Все)' },
    { key: 'basics', name: 'Հիմունքներ (Основы)' },
    { key: 'usage', name: 'Կիրառություններ (Употребление)' },
    { key: 'irregular', name: 'Անկանոն բայեր (Irregulares)' },
    { key: 'near-future', name: 'Մոտ ապագա (Ir a...)' },
    { key: 'be-verbs', name: 'Ser, Estar, Hay' },
    { key: 'dialogue-practice', name: 'Երկխոսություն և Սխալներ' }
  ];

  // Filtering logic
  const filteredPoints = useMemo(() => {
    return grammarPoints.filter((point) => {
      const matchCategory = selectedCategory === 'all' || point.category === selectedCategory;
      const cleanSearch = searchQuery.toLowerCase().trim();
      const matchSearch =
        point.title.toLowerCase().includes(cleanSearch) ||
        point.armenianTitle.toLowerCase().includes(cleanSearch) ||
        point.content.some((line) => line.toLowerCase().includes(cleanSearch));
      const matchComplete = !hideCompleted || !completedPoints.includes(point.id);
      return matchCategory && matchSearch && matchComplete;
    });
  }, [selectedCategory, searchQuery, hideCompleted, completedPoints]);

  const completionPercentage = Math.round((completedPoints.length / grammarPoints.length) * 100);

  return (
    <div className="space-y-6">
      {/* Search and Dashboard Stats */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#D1D5DB] flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-950 font-display flex items-center gap-2 uppercase tracking-tight">
            <BookOpen className="text-[#FF4B4B] w-7 h-7" />
            Իսպաներենի Ապառնի Ժամանակ (Futuro)
          </h2>
          <p className="text-sm text-[#6B7280] mt-1 max-w-xl font-medium">
            Սովորեք իսպաներենի Futuro Simple-ի և Ir a + infinitivo-ի քերականությունը՝ հայերեն բացատրություններով, օրինակներով և խոնարհման կանոններով։
          </p>
        </div>

        {/* Dynamic Progress Circular bar */}
        <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl w-full md:w-auto justify-center border border-[#E5E7EB]">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" stroke="#E2E8F0" strokeWidth="4" fill="transparent" />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="#FF4B4B"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={175}
                strokeDashoffset={175 - (175 * completionPercentage) / 100}
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <span className="absolute text-xs font-black text-slate-900 font-mono">{completionPercentage}%</span>
          </div>
          <div>
            <div className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">ՍՈՎՈՐԱԾ ԿԱՆՈՆՆԵՐ</div>
            <div className="text-sm font-black text-[#111827]">{completedPoints.length} / {grammarPoints.length} կատարված</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs (Text Course vs Fast Conjugation Reference Tables) */}
      <div className="flex bg-[#F3F4F6] p-1.5 rounded-2xl w-fit border border-[#D1D5DB] shadow-3xs">
        <button
          onClick={() => setActiveTab('text')}
          className={`px-5 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
            activeTab === 'text' ? 'bg-[#FF4B4B] text-white shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'
          }`}
          id="tab-text-mode"
        >
          Գրավոր դասագիրք (34 Կետ)
        </button>
        <button
          onClick={() => setActiveTab('tables')}
          className={`px-5 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
            activeTab === 'tables' ? 'bg-[#FF4B4B] text-white shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'
          }`}
          id="tab-tables-mode"
        >
          Խոնարհման Աղյուսակներ (Tablas)
        </button>
      </div>

      {activeTab === 'text' ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filtering Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#D1D5DB] space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest pb-2.5 border-b border-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FF4B4B]" />
                Բաժիններ
              </h3>

              {/* Category buttons list */}
              <div className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-between ${
                      selectedCategory === cat.key
                        ? 'bg-[#FF4B4B] text-white font-extrabold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{cat.name}</span>
                    {cat.key !== 'all' && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${selectedCategory === cat.key ? 'bg-red-700 text-white font-bold' : 'bg-slate-100 text-slate-500 font-bold'}`}>
                        {grammarPoints.filter(p => p.category === cat.key).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Extra toggles */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 font-bold">
                  <input
                    type="checkbox"
                    checked={hideCompleted}
                    onChange={(e) => setHideCompleted(e.target.checked)}
                    className="rounded text-[#FF4B4B] focus:ring-[#FF4B4B] w-4 h-4 border-[#D1D5DB]"
                  />
                  <span>Թաքցնել ընթերցվածները</span>
                </label>
              </div>
            </div>
          </div>

          {/* Grammar Content Area */}
          <div className="lg:col-span-3 space-y-4">
            {/* Search Input bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Որոնել կանոններ կամ բանալի բառեր (օր. ganar, hacer, ապառնի)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-slate-850 pl-12 pr-4 py-3 rounded-2xl border border-[#D1D5DB] focus:ring-2 focus:ring-[#FF4B4B] focus:outline-none transition-all placeholder-slate-400 text-sm shadow-sm"
                id="search-grammar-box"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-450 hover:text-slate-700 font-bold"
                >
                  Մաքրել
                </button>
              )}
            </div>

            {/* Quick Helper Tip styled in custom alert colors */}
            <div className="bg-[#FFF9F9] rounded-2xl p-4 border border-[#FFE4E4] text-xs text-[#111827] flex gap-3">
              <AlertCircle className="w-5 h-5 text-[#FF4B4B] shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold text-[#FF4B4B] uppercase tracking-wide block mb-0.5">Օգտակար խորհուրդ.</span> Յուրաքանչյուր կանոն կարդալուց հետո նշեք այն որպես <strong>«Սովորեցի»</strong> վերևի աջ անկյունում՝ պրոգրեսը պահպանելու համար: Անկանոն բայերի հիմքերը հատուկ ուշադրության են արժանի։
              </div>
            </div>

            {/* Listed points list */}
            <div className="space-y-4">
              {filteredPoints.length === 0 ? (
                <div className="bg-white text-center py-16 px-6 rounded-3xl border-2 border-dashed border-[#D1D5DB]">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-[#6B7280] font-bold">Համընկնումներ չեն գտնվել:</p>
                </div>
              ) : (
                filteredPoints.map((point, idx) => {
                  const isCompleted = completedPoints.includes(point.id);
                  return (
                    <motion.div
                      key={point.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: Math.min(idx * 0.04, 0.3) }}
                      className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                        isCompleted ? 'border-[#FF4B4B] shadow-xs' : 'border-[#D1D5DB] shadow-sm'
                      }`}
                    >
                      {/* Point Header with Geometric layout */}
                      <div className={`px-5 py-4 flex justify-between items-center bg-gradient-to-r gap-4 ${
                        isCompleted ? 'from-[#FFF9F9] to-white border-b border-[#FFE4E4]' : 'from-[#F9FAFB] to-white border-b border-[#D1D5DB]'
                      }`}>
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center shrink-0 ${
                            isCompleted ? 'bg-[#FF4B4B] text-white font-display' : 'bg-[#111827] text-white font-display'
                          }`}>
                            {point.id}
                          </span>
                          <div>
                            <h4 className="text-sm font-black text-slate-950 font-sans tracking-tight leading-snug">{point.title}</h4>
                            <p className="text-[11px] text-slate-500 font-bold">{point.armenianTitle}</p>
                          </div>
                        </div>

                        {/* Completed toggle item */}
                        <button
                          onClick={() => toggleCompletePoint(point.id)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                            isCompleted
                              ? 'bg-[#FFE4E6] text-[#FF4B4B] border border-[#FFE4E4] hover:bg-[#FFDADA]'
                              : 'bg-white border-2 border-[#111827] text-[#111827] hover:bg-[#111827] hover:text-white'
                          }`}
                          title={isCompleted ? "Նշել որպես չկարդացված" : "Նշել որպես կարդացված"}
                        >
                          {isCompleted ? (
                            <>
                              <Check className="w-3.5 h-3.5 stroke-[3px]" />
                              <span>Սովորեցի՛</span>
                            </>
                          ) : (
                            <>
                              <Star className="w-3.5 h-3.5" />
                              <span>Սովորել</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Content details and key notes */}
                      <div className="p-5 space-y-4">
                        <div className="space-y-2">
                          {point.content.map((text, lIdx) => (
                            <p
                              key={lIdx}
                              className={`text-sm leading-relaxed ${
                                text.includes('—') || text.includes('•')
                                  ? 'text-slate-800 pl-2 font-semibold border-l-2 border-[#FF4B4B]'
                                  : 'text-[#4B5563]'
                              }`}
                            >
                              {text}
                            </p>
                          ))}
                        </div>

                        {/* Visual Examples */}
                        {point.examples && point.examples.length > 0 && (
                          <div className="bg-[#FFF9F9] rounded-xl p-4 border border-[#FFE4E4] space-y-2.5">
                            <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#FF4B4B] block">ԿԻՐԱՌԱԿԱՆ ՕՐԻՆԱԿՆԵՐ</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {point.examples.map((ex, exIdx) => (
                                <div key={exIdx} className="bg-white p-3 rounded-lg border border-[#FFE4E4] hover:border-[#FF4B4B] transition-all">
                                  <div className="text-[#FF4B4B] font-extrabold tracking-wide text-sm">{ex.spanish}</div>
                                  <div className="text-[#4B5563] text-xs mt-1 font-semibold">{ex.armenian}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : (
        /* FAST CONJUGATION TABLES */
        <div className="space-y-8 bg-white p-6 rounded-3xl border border-[#D1D5DB] shadow-sm">
          <div>
            <h3 className="text-xl font-black text-slate-950 flex items-center gap-2 uppercase font-display tracking-tight">
              <Sparkles className="text-[#FF4B4B] w-5 h-5 animate-pulse" />
              Կանոնավոր բայերի Խոնարհման Սխեմաներ (-AR, -ER, -IR)
            </h3>
            <p className="text-sm text-[#4B5563] mt-1 font-medium">
              Ինչպես տեսնում եք, կանոնավոր բայերի ապառնիի վերջավորությունները համընկնում են բոլոր 3 խմբերի համար:
            </p>
          </div>

          {/* Core grammar ending blocks */}
          <div className="bg-[#FFF9F9] rounded-2xl p-5 border border-[#FFE4E4]">
            <h4 className="text-xs font-black text-[#FF4B4B] uppercase tracking-widest mb-3 text-center">Ապառնիի ունիվերսալ վերջավորություններ</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
              {[
                { pronoun: 'yo (ես)', ending: '-é' },
                { pronoun: 'tú (դու)', ending: '-ás' },
                { pronoun: 'él/ella / usted (նա)', ending: '-á' },
                { pronoun: 'nosotros (մենք)', ending: '-emos' },
                { pronoun: 'vosotros (դուք)', ending: '-éis' },
                { pronoun: 'ellos/ellas (նրանք)', ending: '-án' }
              ].map((item, id) => (
                <div key={id} className="bg-white p-3 rounded-xl border border-[#FFE4E4] shadow-sm">
                  <span className="text-[11px] font-bold text-slate-500 block">{item.pronoun}</span>
                  <span className="text-xl font-black text-[#FF4B4B] font-display mt-1 block tracking-tight">{item.ending}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verbsRegular.map((verb) => (
              <div key={verb.infinitive} className="border-2 border-[#D1D5DB] rounded-2xl overflow-hidden hover:border-black transition-all">
                <div className="bg-[#111827] text-white p-3 text-center font-display uppercase tracking-wider">
                  <span className="text-sm font-black capitalize">{verb.infinitive}</span>
                  <span className="text-[10px] block text-slate-400 font-bold">({verb.translation})</span>
                </div>
                <div className="p-3 divide-y divide-slate-100">
                  {Object.entries(verb.forms).map(([pronoun, conjugate]) => (
                    <div key={pronoun} className="py-2.5 px-1 flex justify-between text-xs items-center font-medium">
                      <span className="font-bold text-slate-400 font-mono">{pronoun}</span>
                      <span className="font-extrabold text-slate-900 font-mono text-sm bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{conjugate}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* IRREGULAR STEAM TABLE REFERENCE */}
          <div className="pt-6 border-t border-slate-150">
            <div>
              <h3 className="text-xl font-black text-slate-950 flex items-center gap-2 uppercase font-display tracking-tight">
                <AlertCircle className="text-[#FF4B4B] w-5 h-5" />
                Անկանոն բայերի Ապառնի Հիմքերը (Bases Irregulares)
              </h3>
              <p className="text-sm text-[#4B5563] mt-1 font-medium">
                Այս բայերի infinitivo-ի հիմքը փոխվում է, բայց նրանց ավելանում են նույն ապառնիի վերջավորությունները:
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {verbsIrregular.map((verb) => (
                <div key={verb.infinitive} className="bg-white p-4 rounded-xl border border-[#D1D5DB] hover:border-black flex justify-between items-center transition-all shadow-3xs">
                  <div>
                    <span className="text-sm font-black text-slate-900 capitalize font-sans block">{verb.infinitive}</span>
                    <span className="text-[11px] text-slate-500 font-semibold">({verb.translation})</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Հիմքը (Stem)</span>
                    <span className="text-xs font-black text-[#FF4B4B] tracking-widest font-display bg-[#FFF9F9] px-2.5 py-1 rounded-md border border-[#FFE4E4] inline-block mt-1 uppercase">
                      {verb.stems}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
