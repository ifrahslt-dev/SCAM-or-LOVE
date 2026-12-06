import './index.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { SplashResponse } from '../shared/api';

const dayFromPost = (): number | null => {
  const day = context.postData?.day;
  return typeof day === 'number' ? day : null;
};

// Harmless lines only: nothing here may give away a puzzle's answer.
const BACKGROUND_TEXTS: ['them' | 'me', string][] = [
  ['them', 'ur smile made me drop my iced coffee 😳'],
  ['me', 'lmaooo'],
  ['them', 'not to be dramatic but if you don’t reply i’m moving to the woods'],
  ['me', 'you’ve known me 4 minutes'],
  ['them', 'is that a hot sauce shelf behind you. don’t lie to me'],
  ['them', 'marry me. kidding. unless? 🙂'],
  ['me', 'who is HE'],
  ['them', 'the dog in pic 3 is the most handsome man on this app'],
  ['them', 'you’re funny AND cute?? illegal in 4 states'],
  ['me', 'which 4'],
  ['them', 'pancakes at 8pm like criminals'],
  ['them', 'i typed “hey” 14 times before sending this'],
  ['me', 'stop 😭'],
  ['them', 'my group chat is more invested than me rn'],
  ['them', 'wear something ugly so i don’t get nervous'],
  ['me', 'it’s 3am'],
  ['them', 'ok we’re enemies now. love that for us'],
  ['them', 'u up? 🌙'],
];

// Repeat the lines (shuffled order each pass) so the wall covers any screen size.
const WALL = [0, 1, 2, 3, 4, 5].flatMap((pass) =>
  BACKGROUND_TEXTS.map(
    (_, i) => BACKGROUND_TEXTS[(i * 7 + pass * 5) % BACKGROUND_TEXTS.length]!
  )
);

export const Splash = () => {
  const [info, setInfo] = useState<SplashResponse | null>(null);

  useEffect(() => {
    fetch('/api/splash')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: SplashResponse | null) => setInfo(d))
      .catch(() => setInfo(null));
  }, []);

  const day = info?.day ?? dayFromPost();
  const played = info?.played ?? false;

  return (
    <div className="relative h-full bg-bg flex flex-col items-center justify-center px-5 text-center overflow-hidden">
      {/* Faint wall of texts behind everything */}
      <div
        className="absolute -inset-2 flex flex-wrap content-start gap-1 p-1 overflow-hidden opacity-[0.18] pointer-events-none select-none"
        aria-hidden="true"
      >
        {WALL.map(([from, text], i) => (
          <div
            key={i}
            className={`box grow shrink-0 px-3 py-1.5 text-sm text-center whitespace-nowrap ${from === 'me' ? 'bg-lime' : ''}`}
          >
            {text}
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="box box-lg px-3 py-1 font-pixel text-[22px] leading-none">
          DAILY{day ? ` #${day}` : ''}
        </div>
        <h1 className="font-bold text-[40px] leading-none mt-3">
          scam or love?
        </h1>
        <p className="text-[15px] mt-2 max-w-xs">
          5 unhinged DMs. Some want your heart, some want your wallet.
        </p>

        <button
          type="button"
          onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
          className="box box-lg press mt-4 px-7 h-14 bg-lime font-pixel text-[30px]"
        >
          {played ? `> MY SCORE: ${info?.score ?? 0}` : '> OPEN MY DMS'}
        </button>

        <div className="mt-3 text-xs font-semibold text-muted h-4">
          {info && info.streak > 0 ? `🔥 ${info.streak}-day streak · ` : ''}
          {info && info.players > 0
            ? `${info.players} ${info.players === 1 ? 'player' : 'players'} today`
            : 'sweet... or suspicious?'}
        </div>
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
