# 💘 Scam or Love?

**5 unhinged DMs a day. Some want your heart, some want your wallet. Can you tell which?**

Scam or Love? is a daily game for Reddit, built with Devvit Web as an interactive post. Every day, five people slide into your DMs with screenshot-worthy, out-of-pocket texts. Read each chat and make the call: **🚩 Scam** or **💘 Love**. At the end, the game reveals who was really catfishing you, and what gave them away.

It's funny, a little chaotic, and quietly useful: every chat is fictional, but every trick is real (romance scams, "pig-butchering" crypto pitches, verification-code theft, fake gifts stuck at customs, and more).

## How to play

1. Open today's post and tap **> OPEN MY DMS**.
2. Read each of the 5 chats. They're designed so the scams are _not_ obvious: scammers are just as funny and flirty as the genuine people. Look for the small tells.
3. For each chat, make your **final call**: **SCAM** or **LOVE**. You can go back to the inbox and change your mind until you reveal.
4. Tap **> REVEAL THE SCAMMERS** to see your score, which chats you got right, the giveaway in each one, and what percentage of other players got it right.
5. Post your score to the comments and come back tomorrow for a new set of DMs.

**Scoring:** 150 points per correct call, 750 max. Your result is shared as an emoji grid (🟩 right, 🟥 wrong).

## Daily loop & Reddit features

- **New chats every day.** A new puzzle post is created automatically every day at 00:01 UTC (scheduler). Each post is tied to its day, so older posts stay playable as an archive.
- **Streaks.** Play on consecutive days to build a streak.
- **User flair.** Streaks unlock subreddit flair: 🔍 Scam Spotter (3 days), 🕵️ Scam Buster (7), 💘 Love Detective (14), 🛡️ Heart Guardian (30).
- **Comments.** One tap posts your score grid as a comment, so the post's comments become a scoreboard and a debate about the tricky chats.
- **Leaderboards.** Daily and all-time, stored in Redis.
- **Community stats.** After the reveal, each chat shows what percentage of players got it right.
- **Community submissions.** Players can submit real scam or out-of-pocket messages they've received (with personal details removed). Moderators can review them from the subreddit menu for future puzzles.
- **One play per day per account**, so scores and streaks stay fair.

## Content design

- 50 handwritten chats (10 days × 5), each with a short, educational explanation shown at the reveal.
- Scams are deliberately subtle: verified-looking profiles, no direct money ask, the tell hidden in one small line (a bank question, a "read me the code", a crypto aside, "don't tell your friends").
- Genuine people are just as chaotic, but consistent, specific, and happy to meet in public or video call.
- Tells are always **behaviours**, never nationality, accent, or English level. Content is kept PG-13.

## Look & feel

A "Candy Hearts × Y2K" theme: pastel pink, lime green, thick ink outlines with hard drop shadows, a rounded body font (Fredoka) and a pixel display font (VT323) with a blinking cursor. The feed preview has a faint wall of text messages behind the title.

## Moderator tools

From the subreddit menu (moderators only):

- **Post today's Scam or Love?** creates the day's post manually (the scheduler does this automatically).
- **Scam or Love? submissions** shows the latest player-submitted messages.

## Tech

- **Devvit Web** interactive post: React 19 + Tailwind CSS 4 (Vite) client, Hono server.
- **Redis** for answers, streaks, leaderboards, stats and submissions.
- **Scheduler** for the daily post; **Reddit API** for flair and comments.
- Answers are graded on the server; the client never receives the solutions before you submit.

## Running it yourself

```
npm install
npm run dev      # playtest on your test subreddit
npm run deploy   # type-check, lint and upload
```
