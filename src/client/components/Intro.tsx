type Props = {
  day: number;
  isToday: boolean;
  streak: number;
  resuming: boolean;
  onStart: () => void;
};

const STEPS = [
  '5 people slid into your DMs. It gets unhinged.',
  'Read each chat and call it: scammer, or genuinely into you?',
  'The scams aren’t obvious. Look for the small tells.',
  'At the end, find out who was really catfishing you.',
];

export const Intro = ({ day, isToday, streak, resuming, onStart }: Props) => (
  <div className="flex flex-col items-center justify-center h-full px-5 py-6 text-center overflow-y-auto">
    <div className="box box-lg px-4 py-2 font-pixel text-[32px] leading-none animate-heartbeat">
      SCAM_OR_LOVE.exe
    </div>
    <h1 className="font-bold text-[34px] leading-tight mt-4">scam or love?</h1>
    <div className="text-sm text-muted mt-1 font-semibold">
      daily #{day}
      {!isToday ? ' · archive' : ''}
      {streak > 0 ? ` · ${streak}-day streak 🔥` : ''}
    </div>

    <div className="mt-5 w-full max-w-sm flex flex-col gap-2.5 text-left">
      {STEPS.map((text, i) => (
        <div key={text} className="box flex gap-3 items-center px-3 py-2.5">
          <span className="font-pixel text-[26px] leading-none w-7 text-center shrink-0">
            {i + 1}
          </span>
          <span className="text-[15px] leading-snug">{text}</span>
        </div>
      ))}
    </div>

    <button
      type="button"
      onClick={onStart}
      className="box box-lg press mt-6 w-full max-w-sm h-14 bg-lime font-pixel text-[30px]"
    >
      {resuming ? '> BACK TO MY DMS' : '> OPEN MY DMS'}
    </button>
    <p className="text-xs text-muted mt-3 max-w-xs">
      150 pts for every right call. Every chat is fictional; every trick is
      real.
    </p>
  </div>
);
