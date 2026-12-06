import { context, reddit, redis } from '@devvit/web/server';
import {
  GRADE_EMOJI,
  MAX_SCORE,
  POINTS,
  type Card,
  type CardResult,
  type Grade,
  type LeaderboardEntry,
  type PublicCard,
  type Summary,
  type Verdict,
} from '../../shared/api';
import { getTodayNumber } from '../../shared/day';

// ── Redis keys ───────────────────────────────────────────────
const resultsKey = (day: number) => `results2:${day}`;
const statsKey = (day: number, index: number) => `stats2:${day}:${index}`;
const summaryKey = (day: number) => `summary2:${day}`;
const streakKey = (user: string) => `streak:${user}`;
const dailyBoardKey = (day: number) => `lb:day:${day}`;
const allTimeBoardKey = 'lb:all';
export const submissionsKey = 'submissions';

// ── Helpers ──────────────────────────────────────────────────
export const getPostDay = (): number => {
  const day = context.postData?.day;
  return typeof day === 'number' && day > 0 ? day : getTodayNumber();
};

export const toPublicCard = (card: Card): PublicCard => ({
  name: card.name,
  age: card.age,
  avatar: card.avatar,
  distance: card.distance,
  job: card.job,
  lookingFor: card.lookingFor,
  about: card.about,
  interests: card.interests,
  prompts: card.prompts,
  photos: card.photos,
  verified: card.verified,
  joined: card.joined,
  chatTime: card.chatTime,
  messages: card.messages,
});

const parseJson = <T>(raw: string | undefined | null): T | null => {
  if (!raw) return null;
  try {
    const parsed: T = JSON.parse(raw);
    return parsed;
  } catch {
    return null;
  }
};

export const getResults = async (day: number, user: string | null) =>
  user
    ? parseJson<CardResult[]>(await redis.hGet(resultsKey(day), user))
    : null;

export const getSummary = async (day: number, user: string | null) =>
  user ? parseJson<Summary>(await redis.hGet(summaryKey(day), user)) : null;

export const getStreak = async (
  user: string | null
): Promise<{ count: number; best: number; last: number }> => {
  if (!user) return { count: 0, best: 0, last: 0 };
  const data = await redis.hGetAll(streakKey(user));
  const last = Number(data.last ?? 0);
  let count = Number(data.count ?? 0);
  if (last < getTodayNumber() - 1) count = 0; // streak broken
  return { count, best: Number(data.best ?? 0), last };
};

// ── Grading ──────────────────────────────────────────────────
const outcomeFor = (
  verdict: Verdict,
  answer: Verdict
): { grade: Grade; outcome: string } => {
  if (answer === 'scam') {
    return verdict === 'scam'
      ? { grade: 'perfect', outcome: '🛡️ Caught the scammer.' }
      : { grade: 'wrong', outcome: '💸 You got scammed.' };
  }
  return verdict === 'love'
    ? { grade: 'perfect', outcome: '💘 Real one, and you knew it.' }
    : { grade: 'wrong', outcome: '👻 You ghosted a real one.' };
};

export const gradeAll = async (
  day: number,
  cards: Card[],
  verdicts: Verdict[],
  countStats: boolean
): Promise<CardResult[]> =>
  Promise.all(
    cards.map(async (card, index) => {
      const verdict = verdicts[index] ?? 'love';
      const { grade, outcome } = outcomeFor(verdict, card.answer);
      const correct = grade === 'perfect';

      const key = statsKey(day, index);
      let total: number;
      let right: number;
      if (countStats) {
        total = await redis.hIncrBy(key, 'total', 1);
        right = correct
          ? await redis.hIncrBy(key, 'correct', 1)
          : Number((await redis.hGet(key, 'correct')) ?? 0);
      } else {
        const stats = await redis.hGetAll(key);
        total = Number(stats.total ?? 0) + 1;
        right = Number(stats.correct ?? 0) + (correct ? 1 : 0);
      }

      return {
        index,
        verdict,
        answer: card.answer,
        grade,
        points: POINTS[grade],
        outcome,
        explanation: card.explanation,
        percentCorrect: total > 0 ? Math.round((right / total) * 100) : 100,
      };
    })
  );

export const buildSummary = (
  results: CardResult[],
  streak: number,
  best: number
): Summary => ({
  score: results.reduce((s, r) => s + r.points, 0),
  max: MAX_SCORE,
  grid: results.map((r) => GRADE_EMOJI[r.grade]).join(''),
  streak,
  best,
  newFlair: null,
  rank: null,
});

// ── Streaks & flair ──────────────────────────────────────────
const FLAIRS: { streak: number; text: string; color: string }[] = [
  { streak: 30, text: '🛡️ Heart Guardian', color: '#7c3aed' },
  { streak: 14, text: '💘 Love Detective', color: '#db2777' },
  { streak: 7, text: '🕵️ Scam Buster', color: '#dc2626' },
  { streak: 3, text: '🔍 Scam Spotter', color: '#ea580c' },
];

const updateStreak = async (user: string, day: number) => {
  const { count, best, last } = await getStreak(user);
  if (last === day) return { count, best, newFlair: null };
  const newCount = last === day - 1 ? count + 1 : 1;
  const newBest = Math.max(best, newCount);
  await redis.hSet(streakKey(user), {
    last: String(day),
    count: String(newCount),
    best: String(newBest),
  });

  let newFlair: string | null = null;
  const earned = FLAIRS.find((f) => f.streak === newCount);
  if (earned && context.subredditName) {
    try {
      await reddit.setUserFlair({
        subredditName: context.subredditName,
        username: user,
        text: earned.text,
        backgroundColor: earned.color,
        textColor: 'light',
      });
      newFlair = earned.text;
    } catch (error) {
      console.error('Could not set flair', error);
    }
  }
  return { count: newCount, best: newBest, newFlair };
};

export const saveDay = async (
  day: number,
  user: string,
  results: CardResult[]
): Promise<Summary> => {
  const base = buildSummary(results, 0, 0);
  await redis.hSet(resultsKey(day), { [user]: JSON.stringify(results) });
  await redis.zAdd(dailyBoardKey(day), { member: user, score: base.score });
  await redis.zIncrBy(allTimeBoardKey, user, base.score);

  // Streaks only count when playing today's puzzle (not the archive).
  const streak =
    day === getTodayNumber()
      ? await updateStreak(user, day)
      : { ...(await getStreak(user)), newFlair: null };

  const summary: Summary = {
    ...base,
    streak: streak.count,
    best: streak.best,
    newFlair: streak.newFlair,
    rank: await getRank(dailyBoardKey(day), user),
  };
  await redis.hSet(summaryKey(day), { [user]: JSON.stringify(summary) });
  return summary;
};

// ── Leaderboards ─────────────────────────────────────────────
const getRank = async (key: string, user: string): Promise<number | null> => {
  const [rank, count] = await Promise.all([
    redis.zRank(key, user),
    redis.zCard(key),
  ]);
  if (rank === undefined) return null;
  return count - rank; // zRank is ascending
};

const getTop = async (key: string, n = 10): Promise<LeaderboardEntry[]> => {
  const rows = await redis.zRange(key, 0, n - 1, { by: 'rank', reverse: true });
  return rows.map((r) => ({ username: r.member, score: r.score }));
};

export const getBoards = async (day: number, user: string | null) => {
  const [today, allTime, myRank] = await Promise.all([
    getTop(dailyBoardKey(day)),
    getTop(allTimeBoardKey),
    user ? getRank(dailyBoardKey(day), user) : Promise.resolve(null),
  ]);
  return { today, allTime, myRank };
};

export const getPlayerCount = async (day: number): Promise<number> =>
  redis.zCard(dailyBoardKey(day));

export const shareText = (day: number, summary: Summary): string =>
  [
    `💘 **Scam or Love? #${day}**: ${summary.score}/${summary.max}`,
    '',
    summary.grid,
    ...(summary.streak > 1 ? ['', `🔥 ${summary.streak}-day streak`] : []),
  ].join('\n');
