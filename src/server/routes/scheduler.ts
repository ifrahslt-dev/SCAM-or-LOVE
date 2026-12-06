import { Hono } from 'hono';
import { ensureDailyPost } from '../core/post';

export const scheduler = new Hono();

scheduler.post('/daily-post', async (c) => {
  try {
    const result = await ensureDailyPost();
    console.log(
      `daily-post: day ${result.day}, created=${result.created}, id=${result.id}`
    );
    return c.json({ status: 'ok' }, 200);
  } catch (error) {
    console.error('daily-post failed', error);
    return c.json({ status: 'error' }, 500);
  }
});
