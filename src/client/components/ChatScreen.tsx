import { useEffect, useRef } from 'react';
import type { PublicCard, Verdict } from '../../shared/api';
import { BackIcon, FlagIcon, HeartIcon } from './Icons';

type Props = {
  card: PublicCard;
  verdict: Verdict | null;
  /** e.g. "2/5" */
  counter?: string;
  onBack: () => void;
  /** Leave out for read-only mode (reviewing after the reveal). */
  onDecide?: (verdict: Verdict) => void;
};

export const ChatScreen = ({
  card,
  verdict,
  counter,
  onBack,
  onDecide,
}: Props) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, []);

  const firstName = card.name.split(' ')[0] ?? card.name;

  return (
    <div className="flex flex-col h-full px-4 pt-4 pb-5 gap-3">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to inbox"
          className="box press w-11 h-11 flex items-center justify-center"
        >
          <BackIcon />
        </button>
        <div className="font-bold text-[22px]">scam or love?</div>
        {counter ? (
          <div className="box bg-lime px-3 py-1 font-semibold text-sm">
            {counter}
          </div>
        ) : (
          <div className="w-11" />
        )}
      </div>

      {/* Contact card */}
      <div className="box box-lg flex items-center gap-3 px-3.5 py-2.5">
        <div className="w-11 h-11 rounded-full border-2 border-ink bg-pink-soft flex items-center justify-center text-2xl shrink-0">
          {card.avatar}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-bold text-lg leading-tight truncate">
            {card.name}, {card.age}
            {card.verified ? (
              <span className="ml-1.5 text-[11px] align-middle bg-[#bfe0ff] border border-ink rounded px-1">
                ✓ verified
              </span>
            ) : null}
          </div>
          <div className="text-[13px] text-muted truncate">
            {card.job} · {card.distance}
          </div>
        </div>
        <div className="text-xs font-semibold text-muted shrink-0">
          {card.chatTime.replace(/^Today\s*/, '')}
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto scroll-thin pt-1.5 pb-2 pr-1 flex flex-col gap-2.5"
      >
        {card.messages.map((msg, i) => {
          const isThem = msg.from === 'them';
          return (
            <div
              key={i}
              className={`box max-w-[80%] px-3.5 py-2 text-[15.5px] leading-snug animate-pop ${
                isThem ? 'self-start' : 'self-end bg-lime'
              }`}
              style={{ animationDelay: `${Math.min(i, 8) * 90}ms` }}
            >
              {msg.text}
            </div>
          );
        })}
      </div>

      {/* Verdict */}
      {onDecide ? (
        <>
          <div className="text-center font-semibold text-muted">
            sweet... or suspicious?
          </div>
          <div className="box box-lg p-3">
            <div className="font-pixel text-[24px] text-center mb-2.5 leading-none">
              &gt; FINAL CALL ON {firstName.toUpperCase()}?
              <span className="cursor-blink">_</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onDecide('scam')}
                className={`box press h-14 bg-pink font-pixel text-[30px] flex items-center justify-center gap-2 ${
                  verdict === 'scam'
                    ? 'outline-3 outline-offset-2 outline-ink'
                    : ''
                }`}
              >
                <FlagIcon /> SCAM
              </button>
              <button
                type="button"
                onClick={() => onDecide('love')}
                className={`box press h-14 bg-lime font-pixel text-[30px] flex items-center justify-center gap-2 ${
                  verdict === 'love'
                    ? 'outline-3 outline-offset-2 outline-ink'
                    : ''
                }`}
              >
                <HeartIcon /> LOVE
              </button>
            </div>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={onBack}
          className="box box-lg press h-12 bg-lime font-pixel text-[26px]"
        >
          &lt; BACK TO RESULTS
        </button>
      )}
    </div>
  );
};
