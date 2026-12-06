import { useEffect, useState } from 'react';
import type { LeaderboardEntry, LeaderboardResponse } from '../../shared/api';
import { CloseIcon } from './Icons';

type Props = {
  username: string | null;
  onClose: () => void;
};

const Board = ({
  title,
  rows,
  username,
}: {
  title: string;
  rows: LeaderboardEntry[];
  username: string | null;
}) => (
  <div>
    <div className="font-pixel text-[22px] leading-none mb-2">&gt; {title}</div>
    {rows.length === 0 ? (
      <div className="text-sm text-muted py-2">
        No players yet. Be the first!
      </div>
    ) : (
      <ol className="flex flex-col gap-1.5">
        {rows.map((r, i) => (
          <li
            key={r.username}
            className={`flex items-center justify-between text-sm px-3 py-1.5 rounded-lg border-2 border-ink ${
              r.username === username ? 'bg-lime' : 'bg-white'
            }`}
          >
            <span className="truncate">
              <span className="inline-block w-7 font-pixel text-[20px] leading-none">
                {i + 1}.
              </span>
              u/{r.username}
            </span>
            <span className="font-bold">{r.score}</span>
          </li>
        ))}
      </ol>
    )}
  </div>
);

export const Leaderboard = ({ username, onClose }: Props) => {
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch('/api/leaderboard')
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status)))
      )
      .then((d: LeaderboardResponse) => setData(d))
      .catch(() => setFailed(true));
  }, []);

  return (
    <div className="absolute inset-0 z-20 bg-ink/40 flex items-end sm:items-center justify-center p-3">
      <div className="box box-lg w-full max-w-md bg-bg p-4 max-h-[90%] overflow-y-auto scroll-thin animate-pop">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-pixel text-[32px] leading-none">LEADERBOARD</h2>
          <button
            type="button"
            onClick={onClose}
            className="box press w-10 h-10 flex items-center justify-center"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>
        {failed ? (
          <div className="text-sm font-semibold">
            Couldn’t load the leaderboard.
          </div>
        ) : null}
        {!data && !failed ? (
          <div className="font-pixel text-[22px]">
            LOADING<span className="cursor-blink">_</span>
          </div>
        ) : null}
        {data ? (
          <div className="flex flex-col gap-5">
            {data.myRank ? (
              <div className="text-sm">
                You’re <span className="font-bold">#{data.myRank}</span> today
              </div>
            ) : null}
            <Board
              title={`TODAY #${data.day}`}
              rows={data.today}
              username={username}
            />
            <Board title="ALL TIME" rows={data.allTime} username={username} />
          </div>
        ) : null}
      </div>
    </div>
  );
};
