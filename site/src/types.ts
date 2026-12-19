export type TrackId = 'orientation' | 'typescript' | 'react' | 'postgres' | 'fullstack';

export type CodeLang = 'java' | 'typescript' | 'tsx' | 'sql' | 'bash' | 'json';

export type Level = 'Beginner' | 'Intermediate' | 'Pro';

export type Route =
  | { page: 'home' }
  | { page: 'module'; moduleId: string }
  | { page: 'playground'; tab?: 'sql' | 'react' | 'eventloop' | 'unions' | 'props' }
  | { page: 'rosetta' }
  | { page: 'teacher' }
  | { page: 'cheatsheets' };

export interface CalloutData {
  kind: 'java-bridge' | 'tip' | 'warning' | 'under-hood' | 'analogy';
  title: string;
  body: string;
}

export interface ComparisonSnippet {
  title: string;
  subtitle?: string;
  left: {
    label: string;
    lang: CodeLang;
    filename?: string;
    code: string;
  };
  right: {
    label: string;
    lang: CodeLang;
    filename?: string;
    code: string;
  };
  takeaway: string;
}

export interface CodeExample {
  title?: string;
  lang: CodeLang;
  filename?: string;
  code: string;
  caption?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface LessonSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: CalloutData;
  comparison?: ComparisonSnippet;
  code?: CodeExample;
  table?: TableData;
  diagram?: 'stack-map' | 'erd' | 'joins' | 'event-loop' | 'render-cycle' | 'mvcc' | 'btree';
  sandbox?: 'sql' | 'react' | 'eventloop' | 'unions' | 'props';
}

export interface QuizQuestion {
  id: string;
  question: string;
  code?: { lang: CodeLang; snippet: string };
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleData {
  id: string;
  number: string;
  track: TrackId;
  level: Level;
  duration: string;
  xp: number;
  title: string;
  subtitle: string;
  summary: string;
  objectives: string[];
  javaPrerequisite?: string;
  sections: LessonSection[];
  quiz: QuizQuestion[];
  homework?: string[];
}

export interface RosettaItem {
  id: string;
  category: 'Types & OOP' | 'Collections & Data' | 'Async & Concurrency' | 'UI & Components' | 'SQL & Persistence' | 'Architecture';
  concept: string;
  java: string;
  targetStack: 'TypeScript' | 'React' | 'PostgreSQL' | 'Node / pg';
  modern: string;
  gotcha: string;
}

export interface SqlChallenge {
  id: string;
  level: Level;
  category: string;
  title: string;
  prompt: string;
  javaHint: string;
  hint: string;
  solution: string;
  expectedColumns?: string[];
  minRows?: number;
}

export interface SessionPlan {
  session: number;
  week: number;
  title: string;
  track: TrackId;
  duration: string;
  moduleId?: string;
  objectives: string[];
  hookAnalogy: string;
  timeline: { time: string; activity: string; notes: string }[];
  commonQuestions: { q: string; a: string }[];
  homework: string;
}

export interface InterviewQA {
  id: string;
  topic: 'TypeScript' | 'React' | 'PostgreSQL' | 'Full-Stack';
  level: Level;
  question: string;
  answer: string;
  javaBridge: string;
}

export interface CheatSheetSection {
  id: string;
  title: string;
  track: TrackId;
  items: { label: string; syntax: string; note: string }[];
}
