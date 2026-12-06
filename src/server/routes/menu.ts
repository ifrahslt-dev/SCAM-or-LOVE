import { Hono } from 'hono';
import type { UiResponse } from '@devvit/web/shared';
import { redis } from '@devvit/web/server';
import { createDailyPost, postUrl } from '../core/post';
import { submissionsKey } from '../core/game';

export const menu = new Hono();

menu.post('/post-create', async (c) => {
  try {
    const post = await createDailyPost();
    return c.json<UiResponse>({ navigateTo: postUrl(post.id) }, 200);
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    return c.json<UiResponse>({ showToast: 'Failed to create post' }, 400);
  }
});

menu.post('/submissions', async (c) => {
  const rows = await redis.zRange(submissionsKey, 0, 4, {
    by: 'rank',
    reverse: true,
  });
  const total = await redis.zCard(submissionsKey);
  const lines = rows.map((r) => {
    try {
      const s: { user: string; text: string } = JSON.parse(r.member);
      return `u/${s.user}: ${s.text}`;
    } catch {
      return r.member;
    }
  });
  return c.json<UiResponse>(
    {
      showForm: {
        name: 'submissionsForm',
        form: {
          title: `Player-submitted messages (${total})`,
          description:
            total === 0 ? 'No submissions yet.' : 'Latest 5 shown below.',
          fields: lines.map((text, i) => ({
            name: `s${i}`,
            label: `Submission ${i + 1}`,
            type: 'paragraph',
            defaultValue: text,
          })),
          acceptLabel: 'Close',
        },
      },
    },
    200
  );
});
