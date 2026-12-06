export type Verdict = 'scam' | 'love';

export type ChatMessage = {
  from: 'them' | 'me';
  text: string;
};

export type Prompt = {
  q: string;
  a: string;
};

export type Profile = {
  name: string;
  age: number;
  avatar: string;
  distance: string;
  job: string;
  lookingFor: string;
  about: string;
  interests: string[];
  prompts: Prompt[];
  /** Photo descriptions, shown as photo tiles. */
  photos: string[];
  verified: boolean;
  joined: string;
};

/** What the client sees: no answer included. */
export type PublicCard = Profile & {
  chatTime: string;
  messages: ChatMessage[];
};

/** Full puzzle, server only. */
export type Card = PublicCard & {
  answer: Verdict;
  /** Shown at the end: what the clues were, in the profile and the chat. */
  explanation: string;
};

export type Grade = 'perfect' | 'wrong';

export type CardResult = {
  index: number;
  verdict: Verdict;
  answer: Verdict;
  grade: Grade;
  points: number;
  outcome: string;
  explanation: string;
  /** Share of players who got this one right, 0-100. */
  percentCorrect: number;
};

export type Summary = {
  score: number;
  max: number;
  grid: string;
  streak: number;
  best: number;
  newFlair: string | null;
  rank: number | null;
};

export type InitResponse = {
  type: 'init';
  day: number;
  isToday: boolean;
  username: string | null;
  cards: PublicCard[];
  results: CardResult[] | null;
  summary: Summary | null;
  streak: number;
};

export type SubmitRequest = {
  verdicts: Verdict[];
};

export type SubmitResponse = {
  type: 'submit';
  results: CardResult[];
  summary: Summary;
};

export type LeaderboardEntry = {
  username: string;
  score: number;
};

export type LeaderboardResponse = {
  type: 'leaderboard';
  day: number;
  today: LeaderboardEntry[];
  allTime: LeaderboardEntry[];
  myRank: number | null;
};

export type SplashResponse = {
  type: 'splash';
  day: number;
  played: boolean;
  score: number | null;
  streak: number;
  players: number;
};

export type SubmitScamRequest = {
  text: string;
};

export type OkResponse = {
  status: 'ok';
  message: string;
};

export type ErrorResponse = {
  status: 'error';
  message: string;
};

export const CARDS_PER_DAY = 5;
export const POINTS: Record<Grade, number> = { perfect: 150, wrong: 0 };
export const MAX_SCORE = CARDS_PER_DAY * POINTS.perfect;

export const GRADE_EMOJI: Record<Grade, string> = {
  perfect: '🟩',
  wrong: '🟥',
};
