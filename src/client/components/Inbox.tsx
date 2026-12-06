import type { PublicCard, Verdict } from '../../shared/api';
import { FlagIcon, HeartIcon } from './Icons';

type Props = {
  cards: PublicCard[];
  verdicts: (Verdict | null)[];
  submitting: boolean;
  error: string | null;
  onOpen: (index: number) => void;
  onReveal: () => void;
};

export const Inbox = ({
  cards,
  verdicts,
  submitting,
  error,
  onOpen,
  onReveal,
}: Props) => {
  const decided = verdicts.filter((v) => v !== null).length;
  const allDecided = decided === cards.length;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scroll-thin px-4 pt-2 pb-2">
        <div className="flex items-end justify-between mb-3">
          <div className="font-pixel text-[34px] leading-none">INBOX.txt</div>
          <div className="box bg-lime px-2.5 py-0.5 text-sm font-semibold">
            {decided}/{cards.length} decided
          </div>
        </div>

        <div className="flex flex-col gap-3 pb-1 pr-1">
          {cards.map((c, i) => {
            const v = verdicts[i] ?? null;
            const lastThem =
              [...c.messages].reverse().find((msg) => msg.from === 'them')
                ?.text ?? '';
            return (
              <button
                key={i}
                type="button"
                onClick={() => onOpen(i)}
                className="box press w-full flex items-center gap-3 px-3 py-2.5 text-left animate-pop"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="relative w-11 h-11 rounded-full border-2 border-ink bg-pink-soft flex items-center justify-center text-2xl shrink-0">
                  {c.avatar}
                  {v === null ? (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-lime border-2 border-ink" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate font-bold">{c.name}</span>
                    <span className="text-[11px] text-muted shrink-0">
                      {c.chatTime.replace(/^Today\s*/, '')}
                    </span>
                  </div>
                  <div
                    className={`text-sm truncate ${v === null ? 'text-ink' : 'text-muted'}`}
                  >
                    {lastThem}
                  </div>
                </div>
                {v !== null ? (
                  <span
                    className={`shrink-0 w-9 h-9 rounded-lg border-2 border-ink flex items-center justify-center ${
                      v === 'scam' ? 'bg-pink' : 'bg-lime'
                    }`}
                    aria-label={
                      v === 'scam' ? 'You called scam' : 'You called love'
                    }
                  >
                    {v === 'scam' ? (
                      <FlagIcon size={16} />
                    ) : (
                      <HeartIcon size={16} />
                    )}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 pb-5 pt-2">
        {error ? (
          <div className="text-xs text-center mb-2 font-semibold">{error}</div>
        ) : null}
        <button
          type="button"
          disabled={!allDecided || submitting}
          onClick={onReveal}
          className="box box-lg press w-full h-14 bg-lime font-pixel text-[26px]"
        >
          {submitting
            ? 'RUNNING BACKGROUND CHECKS...'
            : allDecided
              ? '> REVEAL THE SCAMMERS'
              : `CALL ALL ${cards.length} CHATS FIRST`}
        </button>
      </div>
    </div>
  );
};
