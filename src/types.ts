// Domain model for High5 — CEFR content shapes and persisted learner state.

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

// --- AI / content shapes ---

/** Israel's Ministry of Education lexical band (bagrut curriculum, 2026). */
export type MinistryBand = "I" | "II" | "III";

/** Receptive: understood in reading and listening. Productive: used in speaking and writing. */
export type SkillType = "receptive" | "productive";

export interface GemWord {
  word: string;
  partOfSpeech: string;
  definition: string; // in Hebrew
  example: string; // English sentence
  translation: string; // Hebrew
  band?: MinistryBand;
  skillType?: SkillType;
  wordFamily?: string; // e.g. "explode (v) → explosion (n)"
  contextNote?: string; // Hebrew tip: a second meaning or a typical Hebrew-speaker error
}

export interface GemWordList {
  words: GemWord[];
}

export interface GemQuestion {
  question: string;
  questionHe?: string;
  /** Hebrew shown with the question itself, for a gap that more than one option could fill. */
  hintHe?: string;
  options: string[];
  optionsHe?: string[];
  correctIndex: number;
  explanation: string; // in Hebrew
}

export interface GemLesson {
  title: string;
  explanation: string; // in Hebrew
  questions: GemQuestion[];
}

export interface GemDialogueReply {
  reply: string;
  corrections: string | null;
}

export interface GemQuiz {
  questions: GemQuestion[];
}

// Reading Lab — a short level-adapted passage with a key-word glossary and
// comprehension questions. Addresses "reading live texts".
export interface GemReading {
  title: string; // English + (Hebrew)
  text: string; // the passage, in English
  textHe?: string;
  glossary: GemWord[]; // key words with Hebrew (reuses GemWord)
  questions: GemQuestion[]; // comprehension MCQs (reuses GemQuestion)
}

// Listening practice — a spoken sentence/short dialogue (played via TTS) with
// comprehension questions. Addresses "understanding natural speech".
export interface GemListening {
  transcript: string; // sentence / short dialogue, in English
  transcriptHe?: string;
  questions: GemQuestion[];
}

// Speaking practice — sentences the learner reads aloud, scored against speech
// recognition. Addresses "actually speaking the language".
export interface GemSpeaking {
  prompts: { text: string; translation: string }[];
}

export interface OfflineLevelContent {
  vocabulary: GemWordList[];
  lessons: GemLesson[];
  quizzes: GemQuiz[];
}

// --- Persisted entities (localStorage / optional Firestore) ---

/** Position in a level's course (lesson N follows N-1 finished lessons). */
export interface CourseProgress {
  /** Course days finished so far. */
  readonly daysDone: number;
  /** Local date key (see dateKeyFromTs) of the most recent finish, null before the first. */
  readonly lastDoneDate: string | null;
}

export type CourseByLevel = Partial<Record<Level, CourseProgress>>;

export interface UserProgress {
  currentLevel: Level;
  userName: string;
  nativeLanguage: string;
  points: number;
  streak: number;
  lastActiveTimestamp: number;
  dailyLessonCompletedText: string; // date key — prevents multiple daily claims
  /** Per-level course position (see utils/course.ts); absent until a first lesson is finished. */
  courses?: CourseByLevel;
  /** Local date (YYYY-MM-DD) of the learner's exam; absent when none is set. Synced with the rest of progress. */
  examDate?: string;
}

/** A word the learner has seen in the app (vocabulary screen or saved). */
export interface LearnedWordEntry {
  word: string;
  translation: string;
  level: Level;
  firstSeenAt: number;
}

export interface SavedWord {
  id: string;
  word: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  translation: string;
  level: Level;
  isMastered: boolean;
  savedAt: number;
  /** Typed in by the learner for an upcoming exam (ExamWords screen); absent on ordinary saved words. */
  isExam?: boolean;
  // --- Spaced-repetition (Leitner) fields. Optional so words saved before this
  // feature still load; they are backfilled on first review. ---
  srsLevel?: number; // 0..INTERVALS.length-1 box
  nextReviewAt?: number; // ms timestamp — due when <= now
  reviewCount?: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  messageText: string;
  corrections: string | null;
  level: Level;
  scenario: string;
  timestamp: number;
}

export interface QuizHistory {
  id: string;
  level: Level;
  topic: string;
  score: number;
  totalQuestions: number;
  timestamp: number;
}

/** A completed learning activity shown on the mission calendar. */
export type MissionKind =
  | "lesson"
  | "quiz"
  | "reading"
  | "listening"
  | "speaking"
  | "review"
  | "dialogue"
  | "video"
  | "words"
  | "memorize";

export interface MissionLog {
  id: string;
  kind: MissionKind;
  label: string;
  timestamp: number;
  score?: number;
  total?: number;
}

/**
 * The individual day-scoped flags behind the daily checklist. Each one is
 * either auto-completed by finishing the matching in-app activity, or marked
 * done by hand when the learner did it in another app (see
 * `DailyMissionsState.externalNotes`).
 */
export type DailyMissionFlag =
  | "video"
  | "talk"
  | "words"
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "memorization";

// Daily Missions — the daily checklist behind the five operations (see /
// listen / talk / read / understand) plus the words box, which sits outside
// the five and holds either the day's new words or the week's review. The user marks a
// mission done for the day and earns points; `date` gates re-claiming and
// resets the missions each new day (mirrors dailyLessonCompletedText's
// date-key pattern).
export interface DailyMissionsState {
  date: string;
  video: boolean; // "see" — auto only when done outside; marked by hand
  talk: boolean;
  words: boolean; // auto-completes once 5 words are saved that day
  reading: boolean; // auto-completes on finishing a Reading Lab article
  listening: boolean; // auto-completes on finishing a Listening quiz
  speaking: boolean; // auto-completes on finishing a Speaking practice set
  grammar: boolean; // auto-completes on finishing the Daily Lesson
  // Auto-completes on finishing a Memorization round — the week's 25-word
  // review, which is what the words box offers on Friday/Saturday.
  memorization: boolean;
  // Number of Speaking-practice attempts scored today. Optional so state
  // persisted before this field existed still loads; treated as 0 when
  // absent. Drives diminishing points after the first full round so re-
  // recording the same sentence can't be farmed for unlimited points.
  speakingCount?: number;
  // What the learner did in another app, per mission — e.g. the song they
  // listened to on Spotify or the video they watched on YouTube. Set only for
  // missions completed outside High5; shown on the mission card and written
  // into the calendar entry so the day's log says *what* was done.
  externalNotes?: Partial<Record<DailyMissionFlag, string>>;
}

export type Screen =
  | "onboarding"
  | "dashboard"
  | "lesson"
  | "vocabulary"
  | "dialogue"
  | "quiz"
  | "saved"
  | "progress"
  | "settings"
  | "review"
  | "reading"
  | "listening"
  | "speaking"
  | "calendar"
  | "missions"
  | "memorize"
  | "exam"
  | "leveltest";
