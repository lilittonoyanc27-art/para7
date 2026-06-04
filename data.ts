import { GrammarPoint, VerbConjugation, MatchingPair, IrregularVerbStem, SortingTask, ScrambledSentence, QuizQuestion } from './types';

export const grammarPoints: GrammarPoint[] = [
  {
    id: 1,
    title: "Իսպաներենում ապառնի ժամանակը — Futuro",
    armenianTitle: "Ներածություն և Futuro Simple",
    category: "basics",
    content: [
      "Իսպաներենում ապառնի ժամանակը ցույց է տալիս գործողություն, որը կլինի հետո՝ ապագայում։",
      "Futuro Simple - պարզ ապառնի: Հայերենում հիմնական իմաստը՝ կ- (կգնամ, կգրեմ, կուտեմ, կսովորեմ):",
      "Իսպաներենում Futuro Simple-ը կազմվում է շատ հեշտ. պետք է վերցնել բայի ամբողջ ձևը (infinitivo) և վերջում ավելացնել ապառնիի վերջավորությունները։",
      "Մենք չենք կտրում -ar, -er, -ir վերջավորությունները։ Ամբողջ բային ավելացնում ենք վերջավորությունը։"
    ],
    examples: [
      { spanish: "Mañana estudiaré español.", armenian: "Վաղը ես իսպաներեն կսովորեմ։" },
      { spanish: "El próximo año viajaré a España.", armenian: "Հաջորդ տարի ես կճամփորդեմ Իսպանիա։" }
    ]
  },
  {
    id: 2,
    title: "Վերջավորություններ Futuro Simple-ի համար",
    armenianTitle: "Խոնարհման աղյուսակ",
    category: "basics",
    content: [
      "Բոլոր բայերի համար՝ -AR, -ER, -IR, վերջավորությունները նույնն են.",
      "yo — -é",
      "tú — -ás",
      "él / ella / usted — -á",
      "nosotros/as — -emos",
      "vosotros/as — -éis",
      "ellos/as / ustedes — -án",
      "Շեշտը միշտ ընկնում է վերջավորության վրա, դրա համար կան դիակրիտիկ նշաններ՝ é, ás, á, éis, án։"
    ]
  },
  {
    id: 3,
    title: "Hablar — խոսել (-AR բայերի խոնարհում)",
    armenianTitle: "Hablar բայը ապառնի ժամանակում",
    category: "basics",
    content: [
      "hablaré — ես կխոսեմ",
      "hablarás — դու կխոսես",
      "hablará — նա / Դուք կխոսի / կխոսեք",
      "hablaremos — մենք կխոսենք",
      "hablaréis — դուք կխոսեք",
      "hablarán — նրանք / Դուք կխոսեն / կխոսեք"
    ],
    examples: [
      { spanish: "Yo hablaré con mi amiga.", armenian: "Ես կխոսեմ իմ ընկերուհու հետ։" },
      { spanish: "Mañana hablaremos por teléfono.", armenian: "Վաղը մենք հեռախոսով կխոսենք։" },
      { spanish: "Ellos hablarán español muy bien.", armenian: "Նրանք շատ լավ իսպաներեն կխոսեն։" }
    ]
  },
  {
    id: 4,
    title: "Comer — ուտել (-ER բայերի խոնարհում)",
    armenianTitle: "Comer բայը ապառնի ժամանակում",
    category: "basics",
    content: [
      "comeré — ես կուտեմ",
      "comerás — դու կուտես",
      "comerá — նա / Դուք կուտի / կուտեք",
      "comeremos — մենք կուտենք",
      "comeréis — դուք կուտեք",
      "comerán — նրանք / Դուք կուտեն / կուտեք"
    ],
    examples: [
      { spanish: "Hoy no comeré pizza.", armenian: "Այսօր ես պիցցա չեմ ուտի։" },
      { spanish: "Mañana comeremos en casa.", armenian: "Վաղը մենք տանը կուտենք։" },
      { spanish: "Carlos comerá con nosotros.", armenian: "Կառլոսը մեզ հետ կուտի։" }
    ]
  },
  {
    id: 5,
    title: "Vivir — ապրել (-IR բայերի խոնարհում)",
    armenianTitle: "Vivir բայը ապառնի ժամանակում",
    category: "basics",
    content: [
      "viviré — ես կապրեմ",
      "vivirás — դու կապրես",
      "vivirá — նա / Դուք կապրի / կապրեք",
      "viviremos — մենք կապրենք",
      "viviréis — դուք կապրեք",
      "vivirán — նրանք / Դուք կապրեն / կապրեք"
    ],
    examples: [
      { spanish: "Viviré en Madrid.", armenian: "Ես կապրեմ Մադրիդում։" },
      { spanish: "Mis parents vivirán cerca de mí.", armenian: "Իմ ծնողները կապրեն ինձ մոտիկ։" },
      { spanish: "Nosotros viviremos juntos.", armenian: "Մենք միասին կապրենք։" }
    ]
  },
  {
    id: 6,
    title: "Ամենապարզ կանոնը (The Simplest Rule)",
    armenianTitle: "Ինչպես հեշտ հիշել",
    category: "basics",
    content: [
      "Futuro Simple-ում՝ infinitivo + վերջավորություն։",
      "Օրինակ՝",
      "hablar + é = hablaré (ես կխոսեմ)",
      "comer + ás = comerás (դու կուտես)",
      "vivir + á = vivirá (նա կապրի)",
      "Այսինքն՝ պետք չէ բայի վերջը կտրել, ի տարբերություն ներկա ժամանակի:"
    ]
  },
  {
    id: 7,
    title: "Երբ ենք օգտագործում Futuro Simple",
    armenianTitle: "Օգտագործման 4 հիմնական դեպքերը",
    category: "usage",
    content: [
      "1) Ապագա գործողություն. Երբ ասում ենք, թե ինչ կլինի ապագայում: (Օրինակ՝ Mañana iré al trabajo. / Վաղը ես կգնամ աշխատանքի:)",
      "2) Խոստում. Երբ խոստանում ենք ինչ-որ բան անել: (Օրինակ՝ Te llamaré esta noche. / Ես քեզ կզանգեմ այսօր երեկոյան:)",
      "3) Պլան կամ որոշում. Երբ ասում ենք ապագա պլանի մասին: (Օրինակ՝ Compraré un coche nuevo. / Ես նոր մեքենա կգնեմ:)",
      "4) Կանխատեսում. Երբ ասում ենք՝ ինչ կլինի, ինչպես եղանակի դեպքում: (Օրինակ՝ Mañana hará frío. / Վաղը ցուրտ կլինի:)"
    ],
    examples: [
      { spanish: "Te llamaré esta noche.", armenian: "Ես քեզ կզանգեմ այսօր երեկոյան։ (Խոստում)" },
      { spanish: "Viajaremos a Italia.", armenian: "Մենք կճամփորդենք Իտալիա։ (Որոշում)" },
      { spanish: "Creo que lloverá.", armenian: "Կարծում եմ՝ անձրև կգա։ (Կանխատեսում)" }
    ]
  },
  {
    id: 8,
    title: "Futuro Simple-ի բացասական ձևը",
    armenianTitle: "Ժխտական նախադասություններ",
    category: "usage",
    content: [
      "Բացասական ձևում ուղղակի բայից առաջ դնում ենք no։",
      "Կառուցվածքը: no + բայ Futuro Simple"
    ],
    examples: [
      { spanish: "No estudiaré hoy.", armenian: "Այսօր չեմ սովորի։" },
      { spanish: "No comeremos tarde.", armenian: "Մենք ուշ չենք ուտի։" },
      { spanish: "No irán a la fiesta.", armenian: "Նրանք երեկույթ չեն գնա։" }
    ]
  },
  {
    id: 9,
    title: "Հարցական ձևը",
    armenianTitle: "Հարցեր տալու կառուցվածքը",
    category: "usage",
    content: [
      "Հարցական ձևում բայը նույնն է մնում։ Միայն ինտոնացիան է փոխվում, իսկ գրավոր խոսքում դրվում են հարցական նշաններ՝ սկզբում շրջված (¿) և վերջում սովորական (?):"
    ],
    examples: [
      { spanish: "¿Estudiarás mañana?", armenian: "Վաղը կսովորե՞ս։" },
      { spanish: "¿Vendrás a mi casa?", armenian: "Կգա՞ս իմ տուն։" },
      { spanish: "¿Comeremos juntos?", armenian: "Միասին կուտե՞նք։" }
    ]
  },
  {
    id: 10,
    title: "Ժամանակ ցույց տվող բառեր (Markers)",
    armenianTitle: "Ժամանակային ցուցիչներ",
    category: "usage",
    content: [
      "Futuro Simple-ի հետ հաճախ օգտագործվում են այս բառերը՝",
      "• mañana — վաղը",
      "• pasado mañana — վաղը չէ մյուս օրը",
      "• la próxima semana — հաջորդ շաբաթ",
      "• el próximo mes — հաջորդ ամիս",
      "• el próximo año — հաջորդ տարի",
      "• pronto — շուտով",
      "• después — հետո",
      "• más tarde — ավելի ուշ",
      "• en el futuro — ապագայում"
    ],
    examples: [
      { spanish: "La próxima semana viajaré.", armenian: "Հաջորդ շաբաթ կճամփորդեմ։" },
      { spanish: "Pronto entenderás todo.", armenian: "Շուտով դու ամեն ինչ կհասկանաս։" }
    ]
  },
  {
    id: 11,
    title: "Անկանոն բայեր Futuro Simple-ում",
    armenianTitle: "Ինչպես են փոխվում հիմքերը",
    category: "irregular",
    content: [
      "Որոշ բայեր ամբողջ infinitivo-ով չեն կազմվում։ Դրանց հիմքը փոխվում է, բայց վերջավորությունները նույնն են մնում։",
      "Վերջավորությունները նույնն են՝ -é, -ás, -á, -emos, -éis, -án:",
      "Օրինակներ և անկանոն հիմքեր՝",
      "• Tener — ունենալ -> tendr- (tendré, tendrás, tendrá, tendremos, tendréis, tendrán)",
      "• Venir — գալ -> vendr- (vendré, vendrás, vendrá...)",
      "• Salir — դուրս գալ -> saldr- (saldré, saldrás, saldrá...)",
      "• Poner — դնել -> pondr- (pondré, pondrás, pondrá...)",
      "• Poder — կարողանալ -> podr- (podré, podrás, podrá...)",
      "• Saber — իմանալ -> sabr- (sabré, sabrás, sabrá...)",
      "• Hacer — անել / պատրաստել -> har- (haré, harás, hará...)",
      "• Decir — ասել -> dir- (diré, dirás, dirá...)",
      "• Querer — ուզել / սիրել -> querr- (querré, querrás, querrá...)",
      "• Haber — լինել / օժանդակ -> habr- (habrá)"
    ],
    examples: [
      { spanish: "Mañana tendré tiempo.", armenian: "Վաղը ես ժամանակ կունենամ։" },
      { spanish: "Vendré a tu casa mañana.", armenian: "Վաղը ես կգամ քո տուն։" },
      { spanish: "No podré venir mañana.", armenian: "Ես վաղը չեմ կարողանա գալ։" }
    ]
  },
  {
    id: 12,
    title: "Կարևոր անկանոն բայերի կարճ ցուցակ",
    armenianTitle: "Անկանոնների ամփոփագիր",
    category: "irregular",
    content: [
      "Հիշիր՝ անկանոն բայերի մոտ փոխվում է միայն հիմքը, բայց վերջավորությունները նույնն են։",
      "• tener → tendr + é = tendré",
      "• venir → vendr + ás = vendrás",
      "• hacer → har + á = hará",
      "• decir → dir + é = diré",
      "• salir → saldr + emos = saldremos",
      "• poner → pondr + án = pondrán"
    ]
  },
  {
    id: 13,
    title: "Ir a + infinitivo — մոտ ապագա",
    armenianTitle: "Մոտ ապագայի կառուցվածքը",
    category: "near-future",
    content: [
      "Իսպաներենում ապագա արտահայտելու համար կա նաև շատ օգտագործվող ձև՝ ir a + infinitivo:",
      "Հայերեն թարգմանությունը՝ պատրաստվում եմ անել / պիտի անեմ / անելու եմ։",
      "Կառուցվածքը: ir (խոնարհված) + a + infinitivo (բայի անորոշ դերբայ)"
    ],
    examples: [
      { spanish: "Voy a estudiar.", armenian: "Ես պատրաստվում եմ սովորել։ / Ես սովորելու եմ։" },
      { spanish: "Vamos a comer.", armenian: "Մենք պատրաստվում ենք ուտել։ / Մենք ուտելու ենք։" },
      { spanish: "Ella va a viajar.", armenian: "Նա պատրաստվում է ճամփորդել։ / Նա ճամփորդելու է։" }
    ]
  },
  {
    id: 14,
    title: "Ir բայի ձևերը ներկա ժամանակով",
    armenianTitle: "Ir բայի խոնարհումը",
    category: "near-future",
    content: [
      "Մոտ ապագան (Ir a) կազմելու համար նախ պետք է հիշել Ir (գնալ) բայի ձևերը ներկայում.",
      "• yo voy — ես գնում եմ",
      "• tú vas — դու գնում ես",
      "• él / ella / usted va — նա գնում է",
      "• nosotros/as vamos — մենք գնում ենք",
      "• vosotros/as vais — դուք գնում եք",
      "• ellos/as / ustedes van — նրանք գնում են"
    ],
    examples: [
      { spanish: "Voy a escribir.", armenian: "Ես գրելու եմ։" },
      { spanish: "Vas a leer.", armenian: "Դու կարդալու ես։" },
      { spanish: "Vamos a trabajar.", armenian: "Մենք աշխատելու ենք։" }
    ]
  },
  {
    id: 15,
    title: "Futuro Simple vs Ir a + infinitivo",
    armenianTitle: "Ո՞րն ընտրել: Տարբերությունները",
    category: "near-future",
    content: [
      "Երկուսն էլ կարող են ցույց տալ ապագա, բայց փոքր տարբերություն կա:",
      "Ir a + infinitivo: Օգտագործում ենք, երբ ապագան մոտ է կամ արդեն պլանավորված է, շատ տարածված է խոսակցական իսպաներենում:",
      "Futuro Simple: Օգտագործում ենք ավելի ընդհանուր ապագայի, խոստման, կանխատեսման կամ որոշման համար:"
    ],
    examples: [
      { spanish: "Voy a estudiar esta noche.", armenian: "Այսօր երեկոյան սովորելու եմ (Կոնկրետ մոտ պլան)։" },
      { spanish: "Estudiaré más el próximo año.", armenian: "Հաջորդ տարի ավելի շատ կսովորեմ (Ընդհանուր ապագա, որոշում)։" }
    ]
  },
  {
    id: 16,
    title: "Շատ պարզ տարբերություն",
    armenianTitle: "Ամենակարևոր բանալին",
    category: "near-future",
    content: [
      "Ինչպես հեշտ տարբերակել՝",
      "• Voy a estudiar = ես սովորելու եմ / պատրաստվում եմ սովորել (ավելի մոտ պլան է, խոսակցական)",
      "• Estudiaré = ես կսովորեմ (ավելի պաշտոնական կամ ընդհանուր ապագա է)"
    ]
  },
  {
    id: 17,
    title: "Estar en futuro — լինել ապագայում",
    armenianTitle: "Estar բայը ապառնի ժամանակում",
    category: "be-verbs",
    content: [
      "estar բայը Futuro Simple-ում (կանոնավոր խոնարհում, ամբողջական հիմքով)`",
      "• estaré — ես կլինեմ",
      "• estarás — դու կլինես",
      "• estará — նա կլինի",
      "• estaremos — մենք կլինենք",
      "• estaréis — դուք կլինեք",
      "• estarán — նրանք կլինեն"
    ],
    examples: [
      { spanish: "Mañana estaré en casa.", armenian: "Վաղը ես տանը կլինեմ։" },
      { spanish: "¿Dónde estarás mañana?", armenian: "Վաղը որտե՞ղ կլինես։" },
      { spanish: "Ellos estarán ocupados.", armenian: "Նրանք զբաղված կլինեն։" }
    ]
  },
  {
    id: 18,
    title: "Ser en futuro — լինել",
    armenianTitle: "Ser բայը ապառնի ժամանակում",
    category: "be-verbs",
    content: [
      "ser բայը Futuro Simple-ում (կանոնավոր խոնարհում, հիմքը չի փոխվում)`",
      "• seré — ես կլինեմ",
      "• serás — դու կլինես",
      "• será — նա կլինի",
      "• seremos — մենք կլինենք",
      "• seréis — դուք կլինեք",
      "• serán — նրանք կլինեն"
    ],
    examples: [
      { spanish: "Será interesante.", armenian: "Հետաքրքիր կլինի։" },
      { spanish: "Seré profesora.", armenian: "Ես ուսուցչուհի կլինեմ։" },
      { spanish: "El viaje será largo.", armenian: "Ճամփորդությունը երկար կլինի։" }
    ]
  },
  {
    id: 19,
    title: "Ser vs Estar ապագայում",
    armenianTitle: "Տարբերությունը Ser-ի և Estar-ի միջև",
    category: "be-verbs",
    content: [
      "Տարբերությունն ապագայում նույնն է, ինչ ներկա ժամանակում.",
      "• será — կլինի ինչ-որ բնույթով, որակով, նկարագրությամբ, մասնագիտությամբ (մշտական):",
      "• estará — կլինի ինչ-որ ժամանակավոր վիճակում կամ որևէ տեղում (գտնվելու վայր):"
    ],
    examples: [
      { spanish: "La clase será interesante.", armenian: "Դասը հետաքրքիր կլինի (բնույթ)։" },
      { spanish: "La clase estará en la sala 3.", armenian: "Դասը կլինի 3-րդ սենյակում (տեղանք)։" },
      { spanish: "Carlos será médico.", armenian: "Կառլոսը բժիշկ կլինի (մասնագիտություն)։" },
      { spanish: "Carlos estará cansado.", armenian: "Կառլոսը հոգնած կլինի (վիճակ)։" }
    ]
  },
  {
    id: 20,
    title: "Hay ապագայում — habrá",
    armenianTitle: "Կա/Կան բայը ապագայում",
    category: "be-verbs",
    content: [
      "Ներկա ժամանակում՝ hay (կա / կան)",
      "Ապագայում՝ habrá (կլինի / կլինեն)",
      "Կարևոր՝ habrá-ն նույնն է և՛ եզակիի, և՛ հոգնակիի համար։ Չենք ասում habrán այս իմաստով:"
    ],
    examples: [
      { spanish: "Habrá mucha gente.", armenian: "Շատ մարդ կլինի։" },
      { spanish: "Mañana habrá sol.", armenian: "Վաղը արև կլինի։" },
      { spanish: "Habrá muchos problemas.", armenian: "Շատ խնդիրներ կլինեն (ոչ թե habrán)։" }
    ]
  },
  {
    id: 21,
    title: "Եղանակի մասին ապագայում",
    armenianTitle: "Եղանակային կանխատեսումներ",
    category: "usage",
    content: [
      "Եղանակի մասին խոսելիս շատ է օգտագործվում Futuro Simple-ը.",
      "• Mañana hará frío. — Վաղը ցուրտ կլինի։ (Hacer բայի ապագա ձևը)",
      "• Mañana hará calor. — Վաղը շոգ կլինի։",
      "• Mañana lloverá. — Վաղը անձրև կգա։ (Llover բայից)",
      "• Mañana nevará. — Վաղը ձյուն կգա։ (Nevar բայից)",
      "• Habrá viento. — Քամի կլինի։",
      "• Habrá sol. — Արև կլինի։",
      "• Estará nublado. — Ամպամած կլինի։"
    ]
  },
  {
    id: 22,
    title: "Օրինակներ տարբեր բայերով",
    armenianTitle: "Նախադասությունների պրակտիկա",
    category: "basics",
    content: [
      "Տարբեր հիմնական կանոնավոր բայերի կիրառումը տարբեր դեմքերով.",
      "• Yo estudiaré español mañana. (Վաղը ես իսպաներեն կսովորեմ։)",
      "• Tú leerás este libro. (Դու այս գիրքը կկարդաս։)",
      "• Ella comprará comida. (Նա ուտելիք կգնի։)",
      "• Nosotros iremos al cine. (Մենք կինո կգնանք։)",
      "• Vosotros viviréis en España. (Դուք կապրեք Իսպանիայում։)",
      "• Ellos trabajarán mucho. (Նրանք շատ կաշխատեն։)"
    ]
  },
  {
    id: 23,
    title: "Ir բայը Futuro Simple-ում (կանոնավոր ապառնի)",
    armenianTitle: "Ir բայի Futuro Simple խոնարհումը",
    category: "basics",
    content: [
      "Չպետք է շփոթել `ir a + infinitivo`-ի հետ։ Ir բայը նույնպես ունի իր Futuro Simple ձևերը՝",
      "• iré — ես կգնամ",
      "• irás — դու կգնաս",
      "• irá — նա կգնա",
      "• iremos — մենք կգնանք",
      "• iréis — դուք կգնաք",
      "• irán — նրանք կգնան"
    ],
    examples: [
      { spanish: "Mañana iré al supermercado.", armenian: "Վաղը ես կգնամ սուպերմարկետ։" },
      { spanish: "Iremos a la playa.", armenian: "Մենք կգնանք ծովափ։" },
      { spanish: "Ellos irán a España.", armenian: "Նրանք կգնան Իսպանիա։" }
    ]
  },
  {
    id: 24,
    title: "Hacer բայը ապագայում (Անկանոն)",
    armenianTitle: "Hacer բայի խոնարհումը",
    category: "irregular",
    content: [
      "Hacer (անել / պատրաստել) բայի հիմքը դառնում է `har-`.",
      "• haré — ես կանեմ",
      "• harás — դու կանես",
      "• hará — նա կանի",
      "• haremos — մենք կանենք",
      "• haréis — դուք կանեք",
      "• harán — նրանք կանեն"
    ],
    examples: [
      { spanish: "Haré café.", armenian: "Ես սուրճ կպատրաստեմ։" },
      { spanish: "Haremos la tarea.", armenian: "Մենք առաջադրանքը կանենք։" },
      { spanish: "¿Qué harás mañana?", armenian: "Ի՞նչ կանես վաղը։" }
    ]
  },
  {
    id: 25,
    title: "Decir բայը ապագայում (Անկանոն)",
    armenianTitle: "Decir բայի խոնարհումը",
    category: "irregular",
    content: [
      "Decir (ասել) բայի հիմքը դառնում է `dir-`.",
      "• diré — ես կասեմ",
      "• dirás — դու կասես",
      "• dirá — նա կասի",
      "• diremos — մենք կասենք",
      "• diréis — դուք կասեք",
      "• dirán — նրանք կասեն"
    ],
    examples: [
      { spanish: "Te diré algo importante.", armenian: "Քեզ կարևոր բան կասեմ։" },
      { spanish: "No diré nada.", armenian: "Ոչինչ չեմ ասի։" },
      { spanish: "Ella dirá la verdad.", armenian: "Նա ճշմարտությունը կասի։" }
    ]
  },
  {
    id: 26,
    title: "Poder բայը ապագայում (Անկանոն)",
    armenianTitle: "Poder բայի խոնարհումը",
    category: "irregular",
    content: [
      "Poder (կարողանալ) բայի հիմքը դառնում է `podr-`.",
      "• podré — ես կկարողանամ",
      "• podrás — դու կկարողանաս",
      "• podrá — նա կկարողանա",
      "• podremos — մենք կկարողանանք",
      "• podréis — դուք կկարողանաք",
      "• podrán — նրանք կկարողանան"
    ],
    examples: [
      { spanish: "Podré ayudarte mañana.", armenian: "Ես վաղը կկարողանամ քեզ օգնել։" },
      { spanish: "No podremos venir.", armenian: "Մենք չենք կարողանա գալ։" },
      { spanish: "¿Podrás llamarme?", armenian: "Կկարողանա՞ս ինձ զանգել։" }
    ]
  },
  {
    id: 27,
    title: "Querer բայը ապագայում (Անկանոն)",
    armenianTitle: "Querer բայի խոնարհումը",
    category: "irregular",
    content: [
      "Querer (ուզել / սիրել) բայի հիմքը դառնում է `querr-`.",
      "• querré — ես կուզեմ / կսիրեմ",
      "• querrás — դու կուզես / կսիրես",
      "• querrá — նա կուզի / կսիրի",
      "• querremos — մենք կուզենք / կսիրենք",
      "• querréis — դուք կուզեք / կսիրեք",
      "• querrán — նրանք կուզեն / կսիրեն"
    ],
    examples: [
      { spanish: "Querré descansar después del trabajo.", armenian: "Աշխատանքից հետո ես կուզեմ հանգստանալ։" },
      { spanish: "Siempre te querré.", armenian: "Ես քեզ միշտ կսիրեմ։" }
    ]
  },
  {
    id: 28,
    title: "Տարբերությունը հայերենի հետ",
    armenianTitle: "Իսպաներենի և հայերենի համեմատում",
    category: "dialogue-practice",
    content: [
      "Հայերենում ապառնին ունենում է 'կ-' նախամասնիկ (կգրեմ, կկարդաս):",
      "Իսպաներենում այդ նույն գաղափարն արտահայտվում է բայի վերջավորությամբ.",
      "• escribirá — նա կգրի",
      "• escribiremos — մենք կգրենք",
      "Այսինքն՝ իսպաներենում դերանունը (yo, tú) հաճախ կարելի է բաց թողնել, քանի որ վերջավորությունը հստակ ցույց է տալիս, թե ով է կատարում գործողությունը։"
    ]
  },
  {
    id: 29,
    title: "Փոքր երկխոսություն Futuro Simple-ով",
    armenianTitle: "Խոսակցական երկխոսություն 1",
    category: "dialogue-practice",
    content: [
      "Carlos: ¿Qué harás mañana? (Ի՞նչ կանես վաղը։)",
      "Lucía: Estudiaré español y después iré al parque. (Իսպաներեն կսովորեմ, հետո կգնամ այգի։)",
      "Carlos: Yo también iré al parque. (Ես էլ կգնամ այգի։)",
      "Lucía: Entonces hablaremos allí. (Ուրեմն այնտեղ կխոսենք։)",
      "Carlos: Perfecto, te llamaré antes. (Շատ լավ, մինչև այդ քեզ կզանգեմ։)"
    ]
  },
  {
    id: 30,
    title: "Փոքր երկխոսություն Ir a + infinitivo ձևով",
    armenianTitle: "Խոսակցական երկխոսություն 2",
    category: "dialogue-practice",
    content: [
      "Carlos: ¿Qué vas a hacer hoy? (Ի՞նչ ես անելու այսօր։)",
      "Lucía: Voy a estudiar y después voy a cocinar. (Սովորելու եմ, հետո պատրաստելու եմ։)",
      "Carlos: Yo voy a comprar pan. (Ես հաց եմ գնելու։)",
      "Lucía: ¿Vas a venir a mi casa? (Գալո՞ւ ես իմ տուն։)",
      "Carlos: Sí, voy a venir a las siete. (Այո, գալու եմ ժամը յոթին։)"
    ]
  },
  {
    id: 31,
    title: "Հաճախ օգտագործվող նախադասություններ",
    armenianTitle: "Ամենակարևոր արտահայտությունները",
    category: "dialogue-practice",
    content: [
      "Ահա հաճախ հանդիպող նախադասություններ ապառնիով.",
      "• Mañana estudiaré. (Վաղը կսովորեմ:)",
      "• Te llamaré después. (Քեզ հետո կզանգեմ:)",
      "• No podré venir. (Չեմ կարողանա գալ:)",
      "• Haré la tarea. (Առաջադրանքը կանեմ:)",
      "• Vendré más tarde. (Ավելի ուշ կգամ:)",
      "• Iremos juntos. (Միասին կգնանք:)",
      "• Habrá mucha gente. (Շատ մարդ կլինի:)",
      "• Todo saldrá bien. (Ամեն ինչ լավ կլինի:)",
      "• Será fácil. (Հեշտ կլինի:)",
      "• Estará en casa. (Տանը կլինեմ:)"
    ]
  },
  {
    id: 32,
    title: "Շատ կարևոր սխալներ",
    armenianTitle: "Խուսափեք այս 3 սխալներից",
    category: "dialogue-practice",
    content: [
      "Սխալ 1: Բայի վերջավորության կտրում: Սխալ է 'hablé' (ես խոսեցի՝ անցյալ) օգտագործել որպես ապառնի: Ապառնին է 'hablaré' (ես կխոսեմ):",
      "Սխալ 2: Habrá-ն երբեք չի դառնում habrán, երբ ունի 'կլինի/կլինեն' իմաստը (օրինակ՝ Habrá muchas personas / Շատ մարդիկ կլինեն):",
      "Սխալ 3: 'Voy estudiar' առանց 'a'-ի: Ճիշտ կառույցն է 'Voy a estudiar' (Ես սովորելու եմ):"
    ]
  },
  {
    id: 33,
    title: "Վարժություն (իր պատասխաններով)",
    armenianTitle: "Ինքնաստուգման թարգմանություններ",
    category: "dialogue-practice",
    content: [
      "Փորձիր թարգմանել ինքնուրույն, ապա ստուգիր պատասխանները ստորև.",
      "1. Ես վաղը կսովորեմ։",
      "2. Դու ինձ կզանգես։",
      "3. Նա կգա իմ տուն։",
      "4. Մենք կգնանք այգի։",
      "5. Նրանք շատ կաշխատեն։",
      "6. Վաղը անձրև կգա։",
      "7. Ես չեմ կարողանա գալ։",
      "8. Շատ մարդ կլինի։",
      "9. Ես ճշմարտությունը կասեմ։",
      "10. Մենք միասին կուտենք։"
    ],
    examples: [
      { spanish: "1. Mañana estudiaré.", armenian: "1. Ես վաղը կսովորեմ։" },
      { spanish: "2. Me llamarás.", armenian: "2. Դու ինձ կզանգես։" },
      { spanish: "3. Vendrá a mi casa.", armenian: "3. Նա կգա իմ տուն։" },
      { spanish: "4. Iremos al parque.", armenian: "4. Մենք կգնանք այգի։" },
      { spanish: "5. Trabajarán mucho.", armenian: "5. Նրանք շատ կաշխատեն։" },
      { spanish: "6. Mañana lloverá.", armenian: "6. Վաղը անձրև կգա։" },
      { spanish: "7. No podré venir.", armenian: "7. Ես չեմ կարողանա գալ։" },
      { spanish: "8. Habrá mucha gente.", armenian: "8. Շատ մարդ կլինի։" },
      { spanish: "9. Diré la verdad.", armenian: "9. Ես ճշմարտությունը կասեմ։" },
      { spanish: "10. Comeremos juntos.", armenian: "10. Մենք միասին կուտենք։" }
    ]
  },
  {
    id: 34,
    title: "Ամփոփում և վերջավորություններ",
    armenianTitle: "Հիշելու արագ աղյուսակ",
    category: "basics",
    content: [
      "Իսպաներենում ապագան հիմնականում արտահայտվում է երկու ձևով.",
      "1. Futuro Simple: infinitivo + é, ás, á, emos, éis, án (Խոստում, կանխատեսում, ընդհանուր ապագա)",
      "2. Ir a + infinitivo: ir (voy, vas, va...) + a + infinitivo (Մոտ ապագա, պլան, պատրաստված գործողություն)",
      "Կարճ հիշելու ձևը՝ Voy a estudiar = սովորելու եմ, Estudiaré = կսովորեմ:"
    ]
  }
];

export const verbsRegular: VerbConjugation[] = [
  {
    infinitive: "hablar",
    translation: "խոսել",
    forms: {
      yo: "hablaré",
      tú: "hablarás",
      él: "hablará",
      nosotros: "hablaremos",
      vosotros: "hablaréis",
      ellos: "hablarán"
    }
  },
  {
    infinitive: "comer",
    translation: "ուտել",
    forms: {
      yo: "comeré",
      tú: "comerás",
      él: "comerá",
      nosotros: "comeremos",
      vosotros: "comeréis",
      ellos: "comerán"
    }
  },
  {
    infinitive: "vivir",
    translation: "ապրել",
    forms: {
      yo: "viviré",
      tú: "vivirás",
      él: "vivirá",
      nosotros: "viviremos",
      vosotros: "viviréis",
      ellos: "vivirán"
    }
  },
  {
    infinitive: "estudiar",
    translation: "սովորել",
    forms: {
      yo: "estudiaré",
      tú: "estudiarás",
      él: "estudiará",
      nosotros: "estudiaremos",
      vosotros: "estudiaréis",
      ellos: "estudiarán"
    }
  },
  {
    infinitive: "viajar",
    translation: "ճամփորդել",
    forms: {
      yo: "viajaré",
      tú: "viajarás",
      él: "viajará",
      nosotros: "viajaremos",
      vosotros: "viajaréis",
      ellos: "viajarán"
    }
  }
];

// Irregular verbs with stems
export const verbsIrregular: VerbConjugation[] = [
  {
    infinitive: "tener",
    translation: "ունենալ",
    stems: "tendr-",
    forms: {
      yo: "tendré",
      tú: "tendrás",
      él: "tendrá",
      nosotros: "tendremos",
      vosotros: "tendréis",
      ellos: "tendrán"
    }
  },
  {
    infinitive: "venir",
    translation: "գալ",
    stems: "vendr-",
    forms: {
      yo: "vendré",
      tú: "vendrás",
      él: "vendrá",
      nosotros: "vendremos",
      vosotros: "vendréis",
      ellos: "vendrán"
    }
  },
  {
    infinitive: "salir",
    translation: "դուրս գալ",
    stems: "saldr-",
    forms: {
      yo: "saldré",
      tú: "saldrás",
      él: "saldrá",
      nosotros: "saldremos",
      vosotros: "saldréis",
      ellos: "saldrán"
    }
  },
  {
    infinitive: "poner",
    translation: "դնել",
    stems: "pondr-",
    forms: {
      yo: "pondré",
      tú: "pondrás",
      él: "pondrá",
      nosotros: "pondremos",
      vosotros: "pondréis",
      ellos: "pondrán"
    }
  },
  {
    infinitive: "poder",
    translation: "կարողանալ",
    stems: "podr-",
    forms: {
      yo: "podré",
      tú: "podrás",
      él: "podrá",
      nosotros: "podremos",
      vosotros: "podréis",
      ellos: "podrán"
    }
  },
  {
    infinitive: "saber",
    translation: "իմանալ",
    stems: "sabr-",
    forms: {
      yo: "sabré",
      tú: "sabrás",
      él: "sabrá",
      nosotros: "sabremos",
      vosotros: "sabréis",
      ellos: "sabrán"
    }
  },
  {
    infinitive: "hacer",
    translation: "անել / պատրաստել",
    stems: "har-",
    forms: {
      yo: "haré",
      tú: "harás",
      él: "hará",
      nosotros: "haremos",
      vosotros: "haréis",
      ellos: "harán"
    }
  },
  {
    infinitive: "decir",
    translation: "ասել",
    stems: "dir-",
    forms: {
      yo: "diré",
      tú: "dirás",
      él: "dirá",
      nosotros: "diremos",
      vosotros: "diréis",
      ellos: "dirán"
    }
  },
  {
    infinitive: "querer",
    translation: "ուզել / սիրել",
    stems: "querr-",
    forms: {
      yo: "querré",
      tú: "querrás",
      él: "querrá",
      nosotros: "querremos",
      vosotros: "querréis",
      ellos: "querrán"
    }
  }
];

// Game 2 dataset: Translation card pairings
export const matchingPairs: MatchingPair[] = [
  { id: "1", spanish: "Mañana estudiaré", armenian: "Վաղը կսովորեմ" },
  { id: "2", spanish: "Me llamarás", armenian: "Դու ինձ կզանգես" },
  { id: "3", spanish: "Vendrá a mi casa", armenian: "Նա կգա իմ տուն" },
  { id: "4", spanish: "Iremos al parque", armenian: "Մենք կգնանք այգի" },
  { id: "5", spanish: "Trabajarán mucho", armenian: "Նրանք շատ կաշխատեն" },
  { id: "6", spanish: "Mañana lloverá", armenian: "Վաղը անձրև կգա" },
  { id: "7", spanish: "No podré venir", armenian: "Չեմ կարողանա գալ" },
  { id: "8", spanish: "Habrá mucha gente", armenian: "Շատ մարդ կլինի" },
  { id: "9", spanish: "Diré la verdad", armenian: "Ես ճշմարտությունը կասեմ" },
  { id: "10", spanish: "Comeremos juntos", armenian: "Մենք միասին կուտենք" },
  { id: "11", spanish: "Te llamaré esta noche", armenian: "Ես քեզ կզանգեմ այսօր երեկոյան" },
  { id: "12", spanish: "Todo saldrá bien", armenian: "Ամեն ինչ լավ կլինի" }
];

// Game 3 dataset: Irregular stem assembling
export const irregularStems: IrregularVerbStem[] = [
  { verb: "Tener", translation: "ունենալ", stem: "tendr", correctConjugation: "tendré", pronoun: "yo" },
  { verb: "Venir", translation: "գալ", stem: "vendr", correctConjugation: "vendrás", pronoun: "tú" },
  { verb: "Salir", translation: "դուրս գալ", stem: "saldr", correctConjugation: "saldrá", pronoun: "él/ella" },
  { verb: "Poner", translation: "դնել", stem: "pondr", correctConjugation: "pondremos", pronoun: "nosotros" },
  { verb: "Poder", translation: "կարողանալ", stem: "podr", correctConjugation: "podréis", pronoun: "vosotros" },
  { verb: "Saber", translation: "իմանալ", stem: "sabr", correctConjugation: "sabrán", pronoun: "ellos/ellas" },
  { verb: "Hacer", translation: "անել", stem: "har", correctConjugation: "haré", pronoun: "yo" },
  { verb: "Decir", translation: "ասել", stem: "dir", correctConjugation: "dirá", pronoun: "ella" },
  { verb: "Querer", translation: "սիրել / ուզել", stem: "querr", correctConjugation: "querré", pronoun: "yo" }
];

// Game 4 dataset: Simple vs Near sorting
export const sortingTasks: SortingTask[] = [
  {
    id: "s1",
    sentence: "Voy a estudiar esta noche.",
    armenian: "Այսօր երեկոյան սովորելու եմ։",
    type: "ira",
    explanation: "Ir a + infinitivo կառույցով, քանի որ այն մոտակա կամ արդեն պլանավորված գործողություն է (esta noche):"
  },
  {
    id: "s2",
    sentence: "Estudiaré más el próximo año.",
    armenian: "Հաջորդ տարի ավելի շատ կսովորեմ։",
    type: "simple",
    explanation: "Futuro Simple, քանի որ այն ավելի ընդհանուր, հեռավոր ապագայի որոշում կամ խոստում է (el próximo año):"
  },
  {
    id: "s3",
    sentence: "Te llamaré mañana.",
    armenian: "Վաղը քեզ կզանգեմ։",
    type: "simple",
    explanation: "Futuro Simple, որովհետև սա ապագա խոստում է:"
  },
  {
    id: "s4",
    sentence: "Vamos a cenar en casa.",
    armenian: "Մենք տանը ընթրելու ենք։",
    type: "ira",
    explanation: "Ir a + infinitivo կառույցն է, քանի որ մոտակա, որոշված պլան է:"
  },
  {
    id: "s5",
    sentence: "Creo que lloverá.",
    armenian: "Կարծում եմ՝ անձրև կգա։",
    type: "simple",
    explanation: "Futuro Simple, որովհետև սա կանխատեսում է (creo que...):"
  },
  {
    id: "s6",
    sentence: "Mañana hará frío.",
    armenian: "Վաղը ցուրտ կլինի։",
    type: "simple",
    explanation: "Futuro Simple, քանի որ եղանակային երևույթների կանխատեսումները սովորաբար ասում ենք այս ձևով:"
  },
  {
    id: "s7",
    sentence: "Voy a comprar pan.",
    armenian: "Ես հաց եմ գնելու։",
    type: "ira",
    explanation: "Ir a + infinitivo, քանի որ մոտակա պահին պատրաստված անմիջական գործողություն է:"
  }
];

// Game 5 dataset: Scrambled words ordering
export const scrambledSentences: ScrambledSentence[] = [
  {
    id: "sc1",
    spanishWords: ["estudiaré", "español", "Mañana", "yo"],
    correctOrder: ["Mañana", "estudiaré", "español"],
    armenianTranslation: "Վաղը ես իսպաներեն կսովորեմ (yo-ն սովորաբար բաց է թողնվում):"
  },
  {
    id: "sc2",
    spanishWords: ["a", "casa", "mi", "Vendrá"],
    correctOrder: ["Vendrá", "a", "mi", "casa"],
    armenianTranslation: "Նա կգա իմ տուն (Vendrá a mi casa):"
  },
  {
    id: "sc3",
    spanishWords: ["esta", "llamaré", "Te", "noche"],
    correctOrder: ["Te", "llamaré", "esta", "noche"],
    armenianTranslation: "Ես քեզ կզանգեմ այսօր երեկոյան (Te llamaré esta noche):"
  },
  {
    id: "sc4",
    spanishWords: ["mucha", "gente", "Habrá"],
    correctOrder: ["Habrá", "mucha", "gente"],
    armenianTranslation: "Շատ մարդ կլինի (Habrá mucha gente):"
  },
  {
    id: "sc5",
    spanishWords: ["a", "estudiar", "Voy", "español"],
    correctOrder: ["Voy", "a", "estudiar", "español"],
    armenianTranslation: "Ես պատրաստվում եմ իսպաներեն սովորել / սովորելու եմ (Voy a estudiar español):"
  },
  {
    id: "sc6",
    spanishWords: ["bien", "Todo", "saldrá"],
    correctOrder: ["Todo", "saldrá", "bien"],
    armenianTranslation: "Ամեն ինչ լավ կլինի (Todo saldrá bien):"
  }
];

// Game 6 dataset: Smart feedback multiple choice quiz general overview
export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Ինչպե՞ս է կազմվում իսպաներենում Futuro Simple-ը կանոնավոր բայերի համար:",
    options: [
      "Բայից հեռացնում ենք -ar, -er, -ir-ը և ավելացնում ներկայի վերջավորություններ",
      "Ամբողջ բային (infinitivo) ավելացնում ենք ապառնիի վերջավորությունները",
      "Բայից առաջ դնում ենք 'will' բառը",
      "Բային ավելացնում ենք -ando կամ -iendo"
    ],
    correctIndex: 1,
    explanation: "Futuro Simple-ում բայի վերջավորությունը չի կտրվում. վերցնում ենք ամբողջական infinitivo-ն և ավելացնում վերջավորությունները (օր. hablar + é = hablaré):"
  },
  {
    id: 2,
    question: "Ո՞րն է 'tú' դեմքի ճիշտ վերջավորությունը Futuro Simple-ում:",
    options: [
      "-é",
      "-á",
      "-ás",
      "-emos"
    ],
    correctIndex: 2,
    explanation: "tú (դու) դեմքի համար վերջավորությունն է -ás (շեշտով): Օրինակ՝ comerás (դու կուտես)։"
  },
  {
    id: 3,
    question: "Ո՞րն է 'tener' (ունենալ) բայի ճիշտ ապառնի հիմքը (stem):",
    options: [
      "tener-",
      "tendr-",
      "ten-",
      "tenr-"
    ],
    correctIndex: 1,
    explanation: "Tener-ը անկանոն բայ է ապառնիում, նրա հիմքը դառնում է tendr-, որին ավելանում են սովորական վերջավորությունները: Օրինակ՝ tendré (ես կունենամ)։"
  },
  {
    id: 4,
    question: "Ի՞նչ է նշանակում 'Voy a estudiar' նախադասությունը:",
    options: [
      "Ես երեկ սովորեցի։",
      "Ես սովորում եմ հիմա։",
      "Ես պատրաստվում եմ սովորել / սովորելու եմ։",
      "Ես կցանկանայի սովորել։"
    ],
    correctIndex: 2,
    explanation: "Ir a + infinitivo կառույցը թարգմանվում է որպես պատրաստվում եմ անել, անելու եմ: Սա մոտակա կամ պլանավորված ապագան է:"
  },
  {
    id: 5,
    question: "Ո՞ր տարբերակն է կոպիտ ՍԽԱԼ իսպաներենում:",
    options: [
      "Habrá muchas personas.",
      "Habrán muchas personas.",
      "Todo saldrá bien.",
      "No estudiaré hoy."
    ],
    correctIndex: 1,
    explanation: "Habrá բայը (կլինի/կլինեն) երբեք չի դառնում 'habrán' հոգնակի գոյականների հետ: Ճիշտ ձևն է 'Habrá muchas personas'։"
  },
  {
    id: 6,
    question: "Ի՞նչ տարբերություն կա 'Estará' և 'Será' բառերի միջև ապագայում:",
    options: [
      "Estará-ն նշանակում է կգնա, իսկ Será-ն՝ կլինի",
      "Estará-ն գտնվելու վայր կամ վիճակ է, Será-ն՝ որակ, բնույթ կամ մասնագիտություն",
      "Տարբերություն չկա, հոմանիշներ են",
      "Será-ն հարցական ձևն է, Estará-ն՝ պատասխանը"
    ],
    correctIndex: 1,
    explanation: "Ser-ն ու Estar-ը պահպանում են իրենց տարբերությունները նաև ապառնիում. Será-ն բնութագրում է, Estará-ն՝ տեղադրություն կամ վիճակ:"
  },
  {
    id: 7,
    question: "Ինչպե՞ս կլինի 'Վաղը ցուրտ կլինի' իսպաներեն:",
    options: [
      "Mañana estará frío.",
      "Mañana lloverá frío.",
      "Mañana hará frío.",
      "Mañana habrá frío."
    ],
    correctIndex: 2,
    explanation: "Եղանակային պայմանների համար օգտագործում ենք hacer բայը ապագայում՝ hará frío (ցուրտ կլինի), hará calor (շոգ կլինի):"
  },
  {
    id: 8,
    question: "Ո՞րն է 'decir' (ասել) բայի 'ես կասեմ' ձևը:",
    options: [
      "deciré",
      "diré",
      "deceré",
      "dirás"
    ],
    correctIndex: 1,
    explanation: "Decir բայը անկանոն է, նրա հիմքն է dir-։ Այսպիսով, 'ես կասեմ' կլինի 'diré'։"
  },
  {
    id: 9,
    question: "Ի՞նչ է նշանակում 'Te llamaré' արտահայտությունը:",
    options: [
      "Ես քեզ կզանգեմ։",
      "Դու ինձ կզանգես։",
      "Նա ինձ կզանգի։",
      "Զանգիր ինձ հիմա։"
    ],
    correctIndex: 0,
    explanation: "Te llamaré նշանակում է՝ 'Ես քեզ կզանգեմ' (Te = քեզ, llamar + é = կզանգեմ):"
  },
  {
    id: 10,
    question: "Ի՞նչ պատասխան կլինի '¿Qué vas a hacer hoy?' հարցին:",
    options: [
      "Estudié español ayer.",
      "Voy a estudiar español.",
      "Mañana hará sol.",
      "No estudiaré pasado mañana."
    ],
    correctIndex: 1,
    explanation: "Հարցը տրված է `ir a + infinitivo` ձևով ('Ի՞նչ ես անելու այսօր'), ուստի պատասխանը նույնպես լավագույնս տրվում է այդ կառույցով՝ 'Voy a estudiar español' (սովորելու եմ)։"
  }
];
