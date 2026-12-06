import './index.css';

import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { Verdict } from '../shared/api';
import { useGame } from './hooks/useGame';
import { Intro } from './components/Intro';
import { Inbox } from './components/Inbox';
import { ChatScreen } from './components/ChatScreen';
import { Results } from './components/Results';
import { Leaderboard } from './components/Leaderboard';

type Screen = 'intro' | 'inbox' | 'chat' | 'results' | 'review';

const Logo = ({ day }: { day: number }) => (
  <div className="flex items-center justify-between w-full">
    <div className="font-bold text-[22px]">scam or love?</div>
    <div className="box bg-pink px-2.5 py-0.5 text-sm font-semibold">
      daily #{day}
    </div>
  </div>
);

export const App = () => {
  const { state, decide, submit, submitting, reload } = useGame();
  const [chosenScreen, setScreen] = useState<Screen | null>(null);
  const [chatIndex, setChatIndex] = useState(0);
  const [showBoard, setShowBoard] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (state.status === 'loading') {
    return (
      <div className="h-full bg-bg flex items-center justify-center">
        <div className="box box-lg px-4 py-2 font-pixel text-[30px] animate-heartbeat">
          LOADING<span className="cursor-blink">_</span>
        </div>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="h-full bg-bg flex flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="font-pixel text-[30px] leading-none">
          ERROR 404: LOVE NOT FOUND
        </div>
        <div className="text-muted">{state.message}</div>
        <button
          type="button"
          onClick={() => void reload()}
          className="box box-lg press px-6 h-12 bg-lime font-pixel text-[26px]"
        >
          &gt; RETRY
        </button>
      </div>
    );
  }

  const { data, progress, results, summary } = state;
  const { cards } = data;
  const screen: Screen =
    chosenScreen ?? (summary && results ? 'results' : 'intro');
  const started = progress.verdicts.some((v) => v !== null);

  const openChat = (i: number) => {
    setChatIndex(i);
    setScreen('chat');
  };

  const handleDecide = (verdict: Verdict) => {
    decide(chatIndex, verdict);
    // Go to the next chat that still needs a call, otherwise back to the inbox.
    const after = progress.verdicts.findIndex(
      (v, i) => i > chatIndex && v === null
    );
    const before = progress.verdicts.findIndex(
      (v, i) => i < chatIndex && v === null
    );
    const next = after !== -1 ? after : before;
    if (next !== -1) setChatIndex(next);
    else setScreen('inbox');
  };

  const handleReveal = async () => {
    setSubmitError(null);
    const ok = await submit();
    if (ok) setScreen('results');
    else setSubmitError('Couldn’t reach the server. Try again?');
  };

  const chatCard = cards[chatIndex];

  return (
    <div className="relative h-full bg-bg flex flex-col overflow-hidden">
      {screen === 'intro' ? (
        <Intro
          day={data.day}
          isToday={data.isToday}
          streak={data.streak}
          resuming={started}
          onStart={() => {
            const first = progress.verdicts.findIndex((v) => v === null);
            if (!started && first !== -1) openChat(first);
            else setScreen('inbox');
          }}
        />
      ) : null}

      {screen === 'inbox' ? (
        <>
          <div className="px-4 pt-4 pb-1">
            <Logo day={data.day} />
          </div>
          <div className="flex-1 min-h-0">
            <Inbox
              cards={cards}
              verdicts={progress.verdicts}
              submitting={submitting}
              error={submitError}
              onOpen={openChat}
              onReveal={() => void handleReveal()}
            />
          </div>
        </>
      ) : null}

      {screen === 'chat' && chatCard ? (
        <ChatScreen
          key={chatIndex}
          card={chatCard}
          verdict={progress.verdicts[chatIndex] ?? null}
          counter={`${chatIndex + 1}/${cards.length}`}
          onBack={() => setScreen('inbox')}
          onDecide={handleDecide}
        />
      ) : null}

      {screen === 'review' && chatCard ? (
        <ChatScreen
          key={`review-${chatIndex}`}
          card={chatCard}
          verdict={null}
          onBack={() => setScreen('results')}
        />
      ) : null}

      {screen === 'results' && summary && results ? (
        <Results
          day={data.day}
          isToday={data.isToday}
          username={data.username}
          summary={summary}
          results={results}
          cards={cards}
          onLeaderboard={() => setShowBoard(true)}
          onOpenChat={(i) => {
            setChatIndex(i);
            setScreen('review');
          }}
        />
      ) : null}

      {showBoard ? (
        <Leaderboard
          username={data.username}
          onClose={() => setShowBoard(false)}
        />
      ) : null}
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
