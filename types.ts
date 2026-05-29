export interface GrammarPoint {
  id: number;
  title: string;
  armenianTitle: string;
  content: string[];
  examples?: Array<{
    spanish: string;
    armenian: string;
    highlight?: string;
  }>;
  category: 'basics' | 'usage' | 'irregular' | 'near-future' | 'be-verbs' | 'dialogue-practice';
}

export interface VerbConjugation {
  infinitive: string;
  translation: string;
  stems?: string; // e.g. "tendr-" for irregulars
  forms: {
    yo: string;
    tú: string;
    él: string; // él/ella/usted
    nosotros: string;
    vosotros: string;
    ellos: string; // ellos/ellas/ustedes
  };
}

export interface MatchingPair {
  id: string;
  spanish: string;
  armenian: string;
}

export interface IrregularVerbStem {
  verb: string;
  translation: string;
  stem: string;
  correctConjugation: string;
  pronoun: string;
}

export interface SortingTask {
  id: string;
  sentence: string;
  armenian: string;
  type: 'simple' | 'ira';
  explanation: string;
}

export interface ScrambledSentence {
  id: string;
  spanishWords: string[];
  correctOrder: string[];
  armenianTranslation: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
