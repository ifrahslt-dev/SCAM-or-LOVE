import { Hono } from 'hono';
import { context, reddit, redis } from '@devvit/web/server';
import {
  CARDS_PER_DAY,
  type ErrorResponse,
  type InitResponse,
  type LeaderboardResponse,
  type OkResponse,
  type SplashResponse,
  type SubmitRequest,
  type SubmitResponse,
  type SubmitScamRequest,
} from '../../shared/api';
import { getTodayNumber } from '../../shared/day';
import { getCardsForDay } from '../data/puzzles';
import {
  buildSummary,
  getBoards,
  getPlayerCount,
  getPostDay,
  getResults,
  getStreak,
  getSummary,
  gradeAll,
  saveDay,
  shareText,
  submissionsKey,
  toPublicCard,
} from '../core/game';

export const api = new Hono();

const getUser = async (): Promise<string | null> => {
  try {
    return (await reddit.getCurrentUsername()) ?? null;
  } catch {
    return null;
  }
};

const fail = (message: string): ErrorResponse => ({ status: 'error', message });

api.get('/splash', async (c) => {
  const day = getPostDay();
  const user = await getUser();
  const [summary, streak, players] = await Promise.all([
    getSummary(day, user),
    getStreak(user),
    getPlayerCount(day),
  ]);
  return c.json<SplashResponse>({
    type: 'splash',
    day,
    played: summary !== null,
    score: summary?.score ?? null,
    streak: streak.count,
    players,
  });
});

api.get('/init', async (c) => {
  try {
    const day = getPostDay();
    const user = await getUser();
    const [results, summary, streak] = await Promise.all([
      getResults(day, user),
      getSummary(day, user),
      getStreak(user),
    ]);
    return c.json<InitResponse>({
      type: 'init',
      day,
      isToday: day === getTodayNumber(),
      username: user,
      cards: getCardsForDay(day).map(toPublicCard),
      results,
      summary,
      streak: streak.count,
    });
  } catch (error) {
    console.error('init failed', error);
    return c.json(fail('Could not load today’s messages'), 500);
  }
});

api.post('/submit', async (c) => {
  try {
    const { verdicts } = await c.req.json<SubmitRequest>();
    const valid =
      Array.isArray(verdicts) &&
      verdicts.length === CARDS_PER_DAY &&
      verdicts.every((v) => v === 'scam' || v === 'love');
    if (!valid) return c.json(fail('Invalid submission'), 400);

    const day = getPostDay();
    const user = await getUser();

    // One attempt per day: return the saved result if they already played.
    const [savedResults, savedSummary] = await Promise.all([
      getResults(day, user),
      getSummary(day, user),
    ]);
    if (savedResults && savedSummary) {
      return c.json<SubmitResponse>({
        type: 'submit',
        results: savedResults,
        summary: savedSummary,
      });
    }

    const results = await gradeAll(
      day,
      getCardsForDay(day),
      verdicts,
      user !== null
    );
    const summary = user
      ? await saveDay(day, user, results)
      : buildSummary(results, 0, 0);
    return c.json<SubmitResponse>({ type: 'submit', results, summary });
  } catch (error) {
    console.error('submit failed', error);
    return c.json(fail('Could not save your game'), 500);
  }
});

api.get('/leaderboard', async (c) => {
  const day = getPostDay();
  const user = await getUser();
  const boards = await getBoards(day, user);
  return c.json<LeaderboardResponse>({ type: 'leaderboard', day, ...boards });
});

api.post('/comment', async (c) => {
  const day = getPostDay();
  const user = await getUser();
  if (!user || !context.postId)
    return c.json(fail('Log in to share your result'), 401);
  const summary = await getSummary(day, user);
  if (!summary) return c.json(fail('Finish today’s game first'), 400);

  const text = shareText(day, summary);
  try {
    // Preferred: post as the player themselves.
    await reddit.submitComment({ id: context.postId, text, runAs: 'USER' });
    return c.json<OkResponse>({ status: 'ok', message: 'Result posted! 💘' });
  } catch (userError) {
    console.error(
      'comment as user failed, falling back to app account',
      userError
    );
  }
  try {
    // Fallback: the game's own account posts it, crediting the player.
    await reddit.submitComment({
      id: context.postId,
      text: `u/${user}'s result:\n\n${text}`,
    });
    return c.json<OkResponse>({ status: 'ok', message: 'Result posted! 💘' });
  } catch (error) {
    console.error('comment failed', error);
    return c.json(fail('Could not post your comment. Try Copy instead.'), 500);
  }
});

api.post('/submit-scam', async (c) => {
  const user = await getUser();
  if (!user) return c.json(fail('Log in to submit a message'), 401);
  const { text } = await c.req.json<SubmitScamRequest>();
  const clean = typeof text === 'string' ? text.trim().slice(0, 1500) : '';
  if (clean.length < 10) return c.json(fail('That message is too short'), 400);

  await redis.zAdd(submissionsKey, {
    member: JSON.stringify({ user, text: clean, at: Date.now() }),
    score: Date.now(),
  });
  return c.json<OkResponse>({
    status: 'ok',
    message: 'Thanks! The mods will review it for a future puzzle 🕵️',
  });
});
