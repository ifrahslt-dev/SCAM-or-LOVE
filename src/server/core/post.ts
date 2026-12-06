import { context, reddit, redis } from '@devvit/web/server';
import { getTodayNumber } from '../../shared/day';

const postKey = (day: number) => `post:${day}`;

export const createDailyPost = async (day: number = getTodayNumber()) => {
  const post = await reddit.submitCustomPost({
    title: `💘 Scam or Love? #${day}: 5 unhinged DMs. Who’s a scammer? 🚩`,
    postData: { day },
  });
  await redis.set(postKey(day), post.id);
  return post;
};

/** Used by the daily scheduler: only creates the post if today’s doesn’t exist yet. */
export const ensureDailyPost = async () => {
  const day = getTodayNumber();
  const existing = await redis.get(postKey(day));
  if (existing) return { created: false, id: existing, day };
  const post = await createDailyPost(day);
  return { created: true, id: post.id, day };
};

export const postUrl = (postId: string) =>
  `https://reddit.com/r/${context.subredditName}/comments/${postId}`;
