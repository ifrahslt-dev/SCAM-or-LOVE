import { useCallback, useEffect, useState } from 'react';
import type {
  CardResult,
  InitResponse,
  SubmitResponse,
  Summary,
  Verdict,
} from '../../shared/api';

export type Progress = {
  verdicts: (Verdict | null)[];
};

type GameState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | {
      status: 'ready';
      data: InitResponse;
      progress: Progress;
      results: CardResult[] | null;
      summary: Summary | null;
    };

const storageKey = (day: number) => `scam-or-love:v2:${day}`;

const emptyProgress = (n: number): Progress => ({
  verdicts: Array.from({ length: n }, () => null),
});

const loadProgress = (day: number, n: number): Progress => {
  try {
    const raw = window.localStorage.getItem(storageKey(day));
    if (!raw) return emptyProgress(n);
    const parsed: Progress = JSON.parse(raw);
    if (!Array.isArray(parsed.verdicts) || parsed.verdicts.length !== n)
      return emptyProgress(n);
    return parsed;
  } catch {
    return emptyProgress(n);
  }
};

const saveProgress = (day: number, progress: Progress) => {
  try {
    window.localStorage.setItem(storageKey(day), JSON.stringify(progress));
  } catch {
    // Storage can be unavailable inside some webviews; progress just won't survive a reload.
  }
};

const fetchInit = async (): Promise<GameState> => {
  try {
    const res = await fetch('/api/init');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: InitResponse = await res.json();
    return {
      status: 'ready',
      data,
      progress: loadProgress(data.day, data.cards.length),
      results: data.results,
      summary: data.summary,
    };
  } catch (err) {
    console.error('init failed', err);
    return {
      status: 'error',
      message: 'Couldn’t load today’s messages. Try again?',
    };
  }
};

export const useGame = () => {
  const [state, setState] = useState<GameState>({ status: 'loading' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void fetchInit().then(setState);
  }, []);

  const reload = useCallback(async () => {
    setState({ status: 'loading' });
    setState(await fetchInit());
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setState((prev) => {
      if (prev.status !== 'ready') return prev;
      const progress = fn(prev.progress);
      saveProgress(prev.data.day, progress);
      return { ...prev, progress };
    });
  }, []);

  const decide = useCallback(
    (index: number, verdict: Verdict) =>
      update((p) => {
        const verdicts = [...p.verdicts];
        verdicts[index] = verdict;
        return { ...p, verdicts };
      }),
    [update]
  );

  const submit = useCallback(async (): Promise<boolean> => {
    if (state.status !== 'ready') return false;
    const { verdicts } = state.progress;
    if (verdicts.some((v) => v === null)) return false;
    setSubmitting(true);
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verdicts }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body: SubmitResponse = await res.json();
      setState((prev) =>
        prev.status === 'ready'
          ? { ...prev, results: body.results, summary: body.summary }
          : prev
      );
      return true;
    } catch (err) {
      console.error('submit failed', err);
      return false;
    } finally {
      setSubmitting(false);
    }
  }, [state]);

  return { state, decide, submit, submitting, reload };
};
