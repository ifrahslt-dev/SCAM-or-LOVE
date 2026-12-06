import { Hono } from 'hono';
import type { UiResponse } from '@devvit/web/shared';

export const forms = new Hono();

// The submissions viewer is read-only; closing it does nothing.
forms.post('/submissions-close', async (c) => c.json<UiResponse>({}, 200));
