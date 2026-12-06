import { useState } from 'react';
import { showForm, showLoginPrompt, showToast } from '@devvit/web/client';
import {
  GRADE_EMOJI,
  type CardResult,
  type ErrorResponse,
  type OkResponse,
  type PublicCard,
  type Summary,
} from '../../shared/api';
import { useCountdown } from '../hooks/useCountdown';

type Props = {
  day: number;
  isToday: boolean;
  username: string | null;
  summary: Summary;
  results: CardResult[];
  cards: PublicCard[];
  onLeaderboard: () => void;
  onOpenChat: (index: number) => void;
};

const verdictLine = (score: number, max: number) => {
  const pct = score / max;
  if (pct === 1) return 'Untouchable. Not one scammer got through.';
  if (pct >= 0.8) return 'Sharp eyes. Scammers would hate you.';
  if (pct >= 0.5) return 'Not bad… but a couple of them got you.';
  if (pct > 0) return 'Your heart is way too trusting.';
  return 'Bestie, you got catfished by everyone.';
};

const shareText = (day: number, s: Summary) =>
  `💘 Scam or Love? #${day}: ${s.score}/${s.max}\n${s.grid}${s.streak > 1 ? `\n🔥 ${s.streak}-day streak` : ''}`;

export const Results = ({
  day,
  isToday,
  username,
  summary,
  results,
  cards,
  onLeaderboard,
  onOpenChat,
}: Props) => {
  const countdown = useCountdown();
  const [posting, setPosting] = useState(false);
  const [posted, setPosted] = useState(false);

  const postComment = async () => {
    if (!username) {
      showLoginPrompt();
      return;
    }
    setPosting(true);
    try {
      const res = await fetch('/api/comment', { method: 'POST' });
      const body: OkResponse | ErrorResponse = await res.json();
      showToast(body.message);
      if (body.status === 'ok') setPosted(true);
    } catch {
      showToast('Could not post. Try copying instead.');
    } finally {
      setPosting(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareText(day, summary));
      showToast('Copied! Paste it in the comments 💬');
    } catch {
      showToast('Copy failed on this device');
    }
  };

  const submitScam = async () => {
    if (!username) {
      showLoginPrompt();
      return;
    }
    const res = await showForm({
      title: 'Got an unhinged DM? Share it!',
      description:
        'Paste a scam (or wildly out-of-pocket) message you received. Remove names, numbers and links first. The best ones become future puzzles.',
      fields: [
        {
          name: 'text',
          label: 'The message',
          type: 'paragraph',
          required: true,
        },
      ],
      acceptLabel: 'Submit',
    });
    if (res.action !== 'SUBMITTED') return;
    try {
      const r = await fetch('/api/submit-scam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: res.values.text }),
      });
      const body: OkResponse | ErrorResponse = await r.json();
      showToast(body.message);
    } catch {
      showToast('Could not submit right now');
    }
  };

  return (
    <div className="h-full overflow-y-auto scroll-thin px-4 pt-5 pb-8">
      {/* Score */}
      <div className="box box-lg p-4 text-center animate-pop">
        <div className="font-pixel text-[22px] leading-none">
          &gt; RESULTS: SCAM OR LOVE? #{day}
        </div>
        <div className="font-bold text-[56px] leading-none mt-3">
          {summary.score}
          <span className="text-2xl text-muted">/{summary.max}</span>
        </div>
        <div className="text-[15px] mt-2">
          {verdictLine(summary.score, summary.max)}
        </div>
        <div className="text-[30px] tracking-wider mt-2">{summary.grid}</div>

        <div className="flex justify-center gap-2.5 mt-3 text-sm">
          {isToday && username ? (
            <div className="box bg-lime px-3 py-1.5 font-semibold">
              🔥 {summary.streak}-day streak{' '}
              <span className="text-muted font-medium">
                · best {summary.best}
              </span>
            </div>
          ) : null}
          {summary.rank ? (
            <div className="box bg-pink px-3 py-1.5 font-semibold">
              #{summary.rank} today
            </div>
          ) : null}
        </div>

        {summary.newFlair ? (
          <div className="box bg-lime mt-3 px-3 py-2">
            <div className="font-pixel text-[20px] leading-none">
              NEW FLAIR UNLOCKED
            </div>
            <div className="font-bold text-lg">{summary.newFlair}</div>
          </div>
        ) : null}

        {!username ? (
          <button
            type="button"
            onClick={() => showLoginPrompt()}
            className="mt-3 text-sm underline font-semibold cursor-pointer"
          >
            Log in to save streaks & join the leaderboard
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <button
          type="button"
          disabled={posting || posted}
          onClick={() => void postComment()}
          className="box box-lg press w-full h-14 bg-lime font-pixel text-[26px]"
        >
          {posted
            ? 'POSTED ✓'
            : posting
              ? 'POSTING...'
              : '> POST MY SCORE IN COMMENTS'}
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => void copy()}
            className="box press h-12 font-semibold"
          >
            Copy score
          </button>
          <button
            type="button"
            onClick={onLeaderboard}
            className="box press h-12 bg-pink font-semibold"
          >
            Leaderboard
          </button>
        </div>
      </div>

      {/* The truth */}
      <div className="font-pixel text-[30px] leading-none mt-7 mb-3 text-center">
        &gt; THE TRUTH
      </div>
      <div className="flex flex-col gap-3.5">
        {results.map((r) => {
          const card = cards[r.index];
          if (!card) return null;
          return (
            <div key={r.index} className="box p-3.5 animate-pop">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full border-2 border-ink bg-pink-soft flex items-center justify-center text-xl shrink-0">
                  {card.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold">
                    {card.name}, {card.age}
                  </div>
                  <div className="text-xs text-muted">
                    You called {r.verdict === 'scam' ? 'scam' : 'love'}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`inline-block font-pixel text-[20px] leading-none px-2 py-1 rounded-md border-2 border-ink ${
                      r.answer === 'scam' ? 'bg-pink' : 'bg-lime'
                    }`}
                  >
                    {r.answer === 'scam' ? 'SCAMMER' : 'REAL'}
                  </span>
                  <div className="text-xs mt-1 font-semibold">
                    {GRADE_EMOJI[r.grade]} +{r.points}
                  </div>
                </div>
              </div>
              <div className="mt-2.5 font-bold">{r.outcome}</div>
              <p className="mt-1 text-sm leading-snug">{r.explanation}</p>
              <div className="mt-2 flex items-center justify-between text-xs text-muted">
                <span>{r.percentCorrect}% of players got this one right</span>
                <button
                  type="button"
                  onClick={() => onOpenChat(r.index)}
                  className="underline font-semibold text-ink cursor-pointer"
                >
                  see the DMs
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={() => void submitScam()}
          className="box press w-full py-3 text-sm font-semibold"
        >
          Got an unhinged DM? Submit it for a future puzzle
        </button>
        <div className="font-pixel text-[22px] leading-none">
          NEW DMS IN {countdown}
          <span className="cursor-blink">_</span>
        </div>
      </div>
    </div>
  );
};
