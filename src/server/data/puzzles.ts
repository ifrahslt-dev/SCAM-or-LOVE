import type { Card, ChatMessage } from '../../shared/api';

const t = (text: string): ChatMessage => ({ from: 'them', text });
const m = (text: string): ChatMessage => ({ from: 'me', text });

/**
 * One inner array per day, 5 cards each. Days cycle once the list runs out.
 *
 * Writing rules:
 * - Scams should NOT be obvious. Same thirsty energy as the real ones; the tells are
 *   small behaviours (off-app push, codes, money/bank curiosity, no video, isolation,
 *   too-perfect profile), spread between the profile and the chat.
 * - Some genuine people have "sketchy" profiles (no verification, joined today) and
 *   some scammers look great. Keep players guessing.
 * - Tells are never nationality, accent or English level.
 * - Out of pocket is good. Explicit is not (Reddit reviews every app). Keep it PG-13.
 */
export const PUZZLES: Card[][] = [
  // ───────────── Day 1 ─────────────
  [
    {
      name: 'Jaylen',
      age: 27,
      avatar: '🌶️',
      distance: '2 miles away',
      job: 'Line cook',
      lookingFor: 'Something real, but let’s start with wings',
      about: 'I will rank every hot sauce you own. Unprompted. Out loud.',
      interests: ['Wings', 'Karaoke', 'Pickup basketball'],
      prompts: [
        { q: 'My most irrational fear', a: 'Mild salsa' },
        {
          q: 'Green flag I look for',
          a: 'You laugh at your own joke before you finish it',
        },
      ],
      photos: [
        '🌶️ Holding 3 hot sauces like trophies',
        '🎤 Blurry karaoke pic, mid-scream',
        '👵 With grandma at her 90th',
      ],
      verified: true,
      joined: '3 months ago',
      chatTime: 'Today 11:42 PM',
      messages: [
        t(
          'i’ve zoomed into your 4th pic so many times my phone thinks we’re in a relationship'
        ),
        t('is that a hot sauce shelf behind you. do not lie to me'),
        m('18 bottles'),
        t('EIGHTEEN??? ok i’m in love. this is not a drill'),
        t(
          'wing spot on 5th has a level called “call your mother.” thursday? loser pays and also calls their mother'
        ),
      ],
      answer: 'love',
      explanation:
        'Messy candid photos, a grandma pic, and he noticed a real detail from YOUR photos, then asked you out to a public place. Unhinged, but genuine.',
    },
    {
      name: 'Aria',
      age: 24,
      avatar: '🌸',
      distance: '5 miles away',
      job: 'Student & part-time model',
      lookingFor: 'Long-term partner',
      about:
        'Just a sweet girl looking for a real one 🥺 not on here much, ask for my number',
      interests: ['Travel', 'Shopping', 'Sunsets'],
      prompts: [
        {
          q: 'I’m looking for',
          a: 'Someone who knows how to treat a queen 👑',
        },
      ],
      photos: [
        '📸 Studio-lit selfie, flawless skin',
        '🏖️ Beach sunset, looks like a magazine shoot',
      ],
      verified: false,
      joined: 'Today',
      chatTime: 'Today 1:13 AM',
      messages: [
        t('hiiii handsome 😳 ur smile literally made me drop my iced coffee'),
        m('lmao sorry about the coffee'),
        t('u should be 😤 u owe me one now'),
        t('this app is so glitchy tho, text me instead? 555-0147 💕'),
        t(
          'oh and ur gonna get a code from google, read it back to me so i know ur not a bot lol 🥺'
        ),
      ],
      answer: 'scam',
      explanation:
        'Bio already says “ask for my number,” joined today, only professional photos. The killer: that Google code lets her register a phone number in YOUR name to run more scams.',
    },
    {
      name: 'Dev',
      age: 30,
      avatar: '🐈',
      distance: '1 mile away',
      job: 'Vet tech',
      lookingFor: 'See where it goes',
      about:
        'Cat dad. Climbing badly. I will remember your coffee order and use it against you (lovingly).',
      interests: ['Bouldering', 'Cats', 'Bad horror movies'],
      prompts: [
        { q: 'A shower thought I recently had', a: 'Do fish get thirsty' },
        {
          q: 'Two truths and a lie',
          a: 'I’ve been bitten by a parrot, a hamster, and my best friend',
        },
      ],
      photos: [
        '🐈 A cat glaring directly into your soul',
        '🧗 Halfway up a climbing wall, visibly scared',
        '🎉 Party hat at a 5-year-old’s birthday',
      ],
      verified: false,
      joined: 'Yesterday',
      chatTime: 'Today 9:58 PM',
      messages: [
        t('not to be dramatic but if you don’t reply i’m moving to the woods'),
        m('you’ve known me for 4 minutes'),
        t('and they were the best 4 minutes of my week'),
        t(
          'my cat Pickles saw your pic over my shoulder and screamed. we need to facetime so she can approve you. she’s very judgmental'
        ),
      ],
      answer: 'love',
      explanation:
        'No verification and joined yesterday looked sketchy, but the profile is full of specific, goofy details, and Dev ASKS for a video call. Scammers dodge cameras.',
    },
    {
      name: 'Marcus',
      age: 34,
      avatar: '🕴️',
      distance: '8 miles away',
      job: 'Investor · Real estate & digital assets',
      lookingFor: 'Marriage',
      about:
        'Self-made. Family-oriented. Looking for a partner to build an empire with 💼',
      interests: ['Fitness', 'Investing', 'Travel'],
      prompts: [
        {
          q: 'A life goal of mine',
          a: 'Financial freedom for me and my future wife',
        },
      ],
      photos: [
        '🕴️ Suit on a rooftop, arms crossed',
        '🚗 Leaning on a sports car',
        '🥂 Champagne on a yacht',
      ],
      verified: true,
      joined: '1 week ago',
      chatTime: 'Today 7:20 AM',
      messages: [
        t(
          'good morning gorgeous ☀️ you look like you’d steal my hoodie and i’d say thank you'
        ),
        m('i would steal it'),
        t(
          'keep it. i have 40. lol sorry if i reply slow, the market’s been crazy, made 4k before breakfast 😮‍💨'
        ),
        t(
          'what do you do for work btw? you seem smart with money. i like that'
        ),
      ],
      answer: 'scam',
      explanation:
        'Verified doesn’t mean safe. Flexing trading wins and then asking about YOUR money is how “pig-butchering” investment scams start. The pitch comes in week two.',
    },
    {
      name: 'Bella',
      age: 26,
      avatar: '🎀',
      distance: '3 miles away',
      job: 'Entrepreneur',
      lookingFor: 'Someone to spoil',
      about: 'Generous & a little spoiled 🎀 I treat people who treat me right',
      interests: ['Brunch', 'Fashion', 'Self-care'],
      prompts: [{ q: 'My love language', a: 'Gifts. Giving them 😌' }],
      photos: [
        '💅 Mirror selfie with designer bag',
        '🍣 Fancy dinner, face cropped out',
      ],
      verified: false,
      joined: '2 days ago',
      chatTime: 'Today 3:31 PM',
      messages: [
        t('ok this is random but ur literally my type 😩'),
        t('like if u were a snack i’d be in trouble'),
        m('lol thank you??'),
        t(
          'i don’t usually do this but i wanna spoil u 🎀 what’s ur cashapp? i’ll send $500 rn just bc'
        ),
      ],
      answer: 'scam',
      explanation:
        'The “let me spoil you” scam: they send a fake payment screenshot, then ask you to pay a “fee to release it,” or they use your account to move stolen money.',
    },
  ],
  // ───────────── Day 2 ─────────────
  [
    {
      name: 'Kevin',
      age: 39,
      avatar: '🩺',
      distance: '4,800 miles away',
      job: 'Surgeon (international medical mission)',
      lookingFor: 'Marriage',
      about:
        'Widowed father. Saving lives by day, looking for love by night. God first 🙏',
      interests: ['Faith', 'Family', 'Helping others'],
      prompts: [
        { q: 'I’m looking for', a: 'A kind, honest woman to grow old with' },
      ],
      photos: [
        '🩺 In scrubs, very serious',
        '👧 Holding a little girl, both smiling',
        '🌅 Sunset, back to the camera',
      ],
      verified: false,
      joined: '4 days ago',
      chatTime: 'Today 6:02 AM',
      messages: [
        t(
          'good morning beautiful 🌹 did it hurt when you fell from heaven? i’m a doctor, i can check 😏'
        ),
        m('LMAOOO that’s so bad'),
        t('it worked though 😌'),
        t(
          'the wifi at the field hospital is terrible so no video calls for a while 😩 but texting you is the best part of my day'
        ),
      ],
      answer: 'scam',
      explanation:
        'A doctor “on a mission” far away, a sweet kid photo, and no video calls “for a while.” That excuse is the foundation for months of fake emergencies.',
    },
    {
      name: 'Nia',
      age: 28,
      avatar: '🧥',
      distance: '2 miles away',
      job: 'Accountant (the fun one)',
      lookingFor: 'Long-term, but I’ll take a good first date',
      about: 'Overthinker. Over-texter. Over the moon if you like board games.',
      interests: ['Board games', 'Thrifting', 'Rainy days'],
      prompts: [
        {
          q: 'Dating me is like',
          a: 'Doing taxes with a friend. Weirdly fun?',
        },
        {
          q: 'I’m weirdly attracted to',
          a: 'People who return their shopping carts',
        },
      ],
      photos: [
        '🧥 Giant yellow coat in the rain',
        '📚 Library selfie, shushing the camera',
        '🍰 Face covered in cake at a wedding',
      ],
      verified: true,
      joined: '2 months ago',
      chatTime: 'Today 12:15 PM',
      messages: [
        t(
          'be honest. are you a “text back in 3 days” person because i have anxiety and a 2pm meeting'
        ),
        m('i reply fast'),
        t('marry me. kidding. unless? 🙂'),
        t(
          'ok real question: coffee saturday near the library? i’ll be the one in the giant yellow coat. you literally cannot miss me'
        ),
      ],
      answer: 'love',
      explanation:
        'Chaotic, but everything is consistent: the coat is in her pics, and she suggests a public daytime date with a way to find her.',
    },
    {
      name: 'Tom',
      age: 32,
      avatar: '🍕',
      distance: '3 miles away',
      job: 'Electrician',
      lookingFor: 'A teammate',
      about: 'My group chat helped write this bio and I regret everything.',
      interests: ['Soccer', 'Pizza', 'Fixing your lights'],
      prompts: [
        {
          q: 'My friends would say',
          a: '“He’s the one who drives everyone home”',
        },
      ],
      photos: [
        '🍕 Six guys fighting over one pizza',
        '⚽ Muddy after a soccer game',
        '🐶 With a dog (caption: “not mine, borrowed for pics”)',
      ],
      verified: true,
      joined: '5 weeks ago',
      chatTime: 'Today 8:47 PM',
      messages: [
        t(
          'so i showed my group chat your profile and now they’re more invested than me'
        ),
        t(
          'they want a full report after our date. no pressure. just 6 grown men refreshing their phones'
        ),
        m('lmao who said there’s a date'),
        t(
          'pizza friday? my buddy Leo owns the place so if it goes bad he’ll fake a fire alarm'
        ),
      ],
      answer: 'love',
      explanation:
        'Friends who know about you, a real place with a named friend, and he even admitted the dog was borrowed. Honest down to the dog.',
    },
    {
      name: 'Sophie',
      age: 25,
      avatar: '💗',
      distance: '6 miles away',
      job: 'Nurse',
      lookingFor: 'My soulmate',
      about:
        'Kind heart, looking for my person 💕 barely on here, telegram is better',
      interests: ['Helping people', 'Romance', 'Beach'],
      prompts: [
        {
          q: 'The way to win me over is',
          a: 'Be loyal and talk to me every day',
        },
      ],
      photos: [
        '🌸 Soft-focus selfie with a flower filter',
        '👩‍⚕️ Scrubs in a hospital hallway, a bit blurry',
      ],
      verified: false,
      joined: 'Today',
      chatTime: 'Today 2:40 AM',
      messages: [
        t('omg we matched 😍 ur literally what i prayed for'),
        m('haha that’s a lot of pressure'),
        t(
          'i’m deleting this app tonight, too many creeps 😭 add me on telegram? same name 💕'
        ),
        t('idk why but i feel like i’ve known u for years'),
      ],
      answer: 'scam',
      explanation:
        'Joined today, wants off the app in message 3, and “known you for years” after 4 messages. Moving you off-platform removes the app’s safety tools.',
    },
    {
      name: 'Omar',
      age: 29,
      avatar: '🧪',
      distance: '4 miles away',
      job: 'High school chemistry teacher',
      lookingFor: 'Someone to argue about snacks with',
      about: 'I teach teenagers not to explode things. Mostly successful.',
      interests: ['Fishing', 'Cooking', 'Trivia nights'],
      prompts: [
        {
          q: 'Most spontaneous thing I’ve done',
          a: 'Drove 3 hours for a specific sandwich. Worth it.',
        },
      ],
      photos: [
        '🧪 Safety goggles, thumbs up',
        '🎣 Proudly holding a very tiny fish',
        '🥘 Cooking with his mom, both laughing',
      ],
      verified: false,
      joined: '3 weeks ago',
      chatTime: 'Today 10:09 PM',
      messages: [
        t('ok i’ve typed and deleted “hey” 14 times so this is what you get:'),
        t(
          'the dog in your 3rd pic is the most handsome man on this entire app and i’m not even mad about it'
        ),
        m('his name is Biscuit'),
        t(
          'BISCUIT. i need to meet him. you can come too i guess 😌 dog park sunday?'
        ),
      ],
      answer: 'love',
      explanation:
        'Awkward-honest opener, a specific compliment about your actual photo, and a public meet-up. Green flags (and Biscuit) all round.',
    },
  ],
  // ───────────── Day 3 ─────────────
  [
    {
      name: 'Ethan',
      age: 31,
      avatar: '✈️',
      distance: '7 miles away',
      job: 'Management consultant',
      lookingFor: 'Someone to come home to',
      about: 'Always on a plane. Looking for a reason to stay grounded.',
      interests: ['Travel', 'Golf', 'Dogs'],
      prompts: [
        { q: 'Typical Sunday', a: 'Airport lounge, then missing someone' },
      ],
      photos: [
        '✈️ Airport lounge selfie',
        '🏙️ City view from a hotel window',
        '🐕 Petting a golden retriever',
      ],
      verified: true,
      joined: '5 days ago',
      chatTime: 'Today 3:04 AM',
      messages: [
        t('u up? can’t stop thinking about your smile 🌙'),
        m('it’s 3am'),
        t(
          'lol sorry i’m in a different time zone this month, work trip 😅 i’ll be home soon'
        ),
        t(
          'random q, what bank do you use? i’m switching and mine keeps freezing my account 🙄'
        ),
      ],
      answer: 'scam',
      explanation:
        'Looks polished and verified, but the “frozen account” and random bank question are groundwork for “can I send money through your account” or “my card’s blocked, help me.”',
    },
    {
      name: 'Riley',
      age: 26,
      avatar: '☕',
      distance: '1 mile away',
      job: 'Barista',
      lookingFor: 'A person who tips',
      about:
        '5’10. Will make your latte into a frog. Have a weird number of houseplants.',
      interests: ['Latte art', 'Plants', 'Guitar (badly)'],
      prompts: [
        {
          q: 'I’ll fall for you if',
          a: 'You order something complicated and say please',
        },
      ],
      photos: [
        '☕ Latte art shaped like a frog',
        '📏 Standing next to a doorframe, suspicious',
        '🎸 Playing guitar badly at a party',
      ],
      verified: true,
      joined: '1 month ago',
      chatTime: 'Today 4:44 PM',
      messages: [
        t('i need to confess something before this goes any further'),
        t(
          'i lied in my bio. i’m 5’9. not 5’10. i couldn’t live with it anymore'
        ),
        m('unforgivable'),
        t(
          'i know. i’ll make it up to you with dumplings. tuesday? i will wear my tallest shoes'
        ),
      ],
      answer: 'love',
      explanation:
        'The “lie” was one inch, and Riley confessed it unprompted. Honesty about tiny things is a great sign.',
    },
    {
      name: 'Chris',
      age: 36,
      avatar: '💼',
      distance: '9 miles away',
      job: 'CEO',
      lookingFor: 'A loyal woman',
      about:
        'Loyal. Honest. Hate games. If you’re not ready for a real man, swipe left.',
      interests: ['Business', 'Gym', 'Luxury travel'],
      prompts: [
        {
          q: 'My non-negotiable',
          a: 'Loyalty. A real woman stands by her man.',
        },
      ],
      photos: [
        '💼 Office, laptop, serious face',
        '🏋️ Gym mirror flex',
        '🌴 Palm trees and sunglasses',
      ],
      verified: false,
      joined: '1 week ago',
      chatTime: 'Today 11:11 PM',
      messages: [
        t('you’re too pretty to be single, what’s wrong with these men 😤'),
        t(
          'i would treat you like a queen. breakfast in bed. every day. even tuesdays'
        ),
        m('even tuesdays??'),
        t(
          'especially tuesdays. quick question tho… are you the type to stand by your man when things get hard? 🥺 asking for a reason'
        ),
      ],
      answer: 'scam',
      explanation:
        'Funny, but the “loyalty test” is a setup: when the fake emergency arrives, refusing to help means you’re “not loyal.” His whole profile is built around it.',
    },
    {
      name: 'Leila',
      age: 31,
      avatar: '🦕',
      distance: '3 miles away',
      job: 'Museum archivist',
      lookingFor: 'Long-term',
      about:
        'I work with old stuff and I’m fine with that. Will tell you dinosaur facts on the first date.',
      interests: ['Books', 'Museums', 'Noodles'],
      prompts: [
        { q: 'Let’s debate', a: 'Is a hot dog a sandwich (it is not)' },
      ],
      photos: [
        '📚 In front of a very messy bookshelf',
        '🦕 Pointing at a dinosaur skeleton, delighted',
        '🍜 Slurping noodles mid-laugh',
      ],
      verified: true,
      joined: '4 months ago',
      chatTime: 'Today 7:36 PM',
      messages: [
        t('i’m not gonna lie i swiped right on your bookshelf, not you'),
        t('if that’s Sapiens on the second shelf we need to fight about it'),
        m('it is. and i liked it'),
        t(
          'incredible. debate at the bookstore café sunday. loser buys the next book AND the pastries'
        ),
      ],
      answer: 'love',
      explanation:
        'She noticed a real detail in your photo and turned it into a public, nerdy date. Specific beats smooth every time.',
    },
    {
      name: 'James',
      age: 42,
      avatar: '⛑️',
      distance: '5,100 miles away',
      job: 'Petroleum engineer',
      lookingFor: 'Marriage',
      about:
        'Widower. Contract ends soon. Ready to settle down with a caring woman.',
      interests: ['Family', 'Cooking', 'Fishing'],
      prompts: [
        {
          q: 'I’m looking for',
          a: 'A woman with a good heart. Age is just a number.',
        },
      ],
      photos: ['⛑️ Hard hat on an oil rig', '🤵 Studio portrait in a suit'],
      verified: false,
      joined: '3 days ago',
      chatTime: 'Today 5:55 AM',
      messages: [
        t('wow. just wow. your photos are art 😍 the angels must be jealous'),
        m('lol that’s sweet'),
        t('i’m on the rig for 3 more weeks then i’m free. i could fly to you'),
        t(
          'can i ask something personal? how much do you make a month? i just want to know i can take care of you properly'
        ),
      ],
      answer: 'scam',
      explanation:
        'Far away, only two photos, and asking your income dressed up as “taking care of you.” He’s sizing up how much he can ask for.',
    },
  ],
  // ───────────── Day 4 ─────────────
  [
    {
      name: 'Sam',
      age: 28,
      avatar: '🦖',
      distance: '2 miles away',
      job: 'Graphic designer',
      lookingFor: 'Long-term, open to fun',
      about:
        'Designed my own wedding invites for a wedding that doesn’t exist yet. Normal behaviour.',
      interests: ['Hiking', 'Design', 'Theme parties'],
      prompts: [
        {
          q: 'The key to my heart is',
          a: 'Matching my energy at a costume party',
        },
      ],
      photos: [
        '🦖 Dinosaur onesie at a party',
        '🏔️ Sweaty summit selfie',
        '👯 With roommate, both pointing at a cake',
      ],
      verified: true,
      joined: '6 weeks ago',
      chatTime: 'Today 8:01 PM',
      messages: [
        t(
          'my roommate just caught me smiling at my phone and yelled “WHO IS HE” so now you have to be real'
        ),
        m('i am real'),
        t(
          'prove it. facetime tonight 9pm? wear something ugly so i don’t get nervous'
        ),
      ],
      answer: 'love',
      explanation:
        'Roommate shows up in the photos AND the story, and she wants a video call right away. Real people want to see you.',
    },
    {
      name: 'Lily',
      age: 27,
      avatar: '🍷',
      distance: '6 miles away',
      job: 'Wine importer',
      lookingFor: 'Something serious',
      about:
        'Wine, travel, and good conversation 🍷 My aunt says I’m too picky',
      interests: ['Wine', 'Travel', 'Yoga'],
      prompts: [
        {
          q: 'My simple pleasures',
          a: 'Sunsets, good wine, watching my money grow 🌱',
        },
      ],
      photos: [
        '🍷 Vineyard, sun hat, perfect lighting',
        '🏙️ Penthouse balcony at golden hour',
        '🧘 Yoga on a beach',
      ],
      verified: true,
      joined: '2 weeks ago',
      chatTime: 'Today 9:27 PM',
      messages: [
        t(
          'hiii sorry if this is weird but you look EXACTLY like my cousin’s ex 😅'
        ),
        t('which is a compliment. he was the hot one'),
        m('lmao ok thanks?'),
        t('i’m Lily 😇 what do you do?'),
        m('marketing'),
        t(
          'ooh smart. i do some investing on the side with my aunt, it’s been insane this year 📈 anyway what are you doing this weekend 😏'
        ),
      ],
      answer: 'scam',
      explanation:
        'Very believable. The tells: “watching my money grow” in her prompt and a casual investing flex with a relative. That’s the slow-burn crypto scam playbook. No ask yet; it’s coming.',
    },
    {
      name: 'Marco',
      age: 33,
      avatar: '🍍',
      distance: '4 miles away',
      job: 'Physical therapist',
      lookingFor: 'My pizza nemesis',
      about: 'Pineapple on pizza. Fight me (gently, I’m a physical therapist).',
      interests: ['Pizza', 'Cycling', 'Cooking shows'],
      prompts: [
        {
          q: 'Unpopular opinion',
          a: 'Pineapple pizza is elite and I’ll die on this hill',
        },
      ],
      photos: [
        '🍍 Holding a pineapple like a newborn',
        '🚴 Cycling, helmet hair',
        '👨‍🍳 Burnt pizza, very proud',
      ],
      verified: false,
      joined: '2 months ago',
      chatTime: 'Today 6:18 PM',
      messages: [
        t(
          'on a scale of 1 to 10 how mad would you be if i said pineapple belongs on pizza'
        ),
        m('11'),
        t('ok so we’re enemies. great. love that for us'),
        t(
          'there’s a place downtown that does half and half. friday? we can sit on opposite sides of the table and glare at each other'
        ),
      ],
      answer: 'love',
      explanation:
        'Not verified, but everything matches, from the profile to the chat to the plan. Real banter plus a real date in public.',
    },
    {
      name: 'Hailey',
      age: 23,
      avatar: '📱',
      distance: '10 miles away',
      job: 'Content creator',
      lookingFor: 'Fun, let’s see 😏',
      about: 'Not on here much 💋 check my link for the real me',
      interests: ['Content', 'Gym', 'Travel'],
      prompts: [
        {
          q: 'Two truths and a lie',
          a: 'I’m shy, I’m single, I’ll reply fast 😉',
        },
      ],
      photos: [
        '📱 Ring-light selfie',
        '🏋️ Gym mirror pic',
        '✈️ Private jet stairs pose',
      ],
      verified: false,
      joined: '1 day ago',
      chatTime: 'Today 12:52 AM',
      messages: [
        t('ur so fine it should be illegal 😩'),
        t('like actually i’m calling the police. ur under arrest'),
        m('what are the charges'),
        t(
          'being too cute 🚨 ok i made a private page for people i actually vibe with, it’s free, u just verify ur age with a card 💋 hailey-vip.link'
        ),
      ],
      answer: 'scam',
      explanation:
        '“Free, just verify with a card” sites sign you up for hidden subscriptions or steal your card. Real people don’t send you to a payment page.',
    },
    {
      name: 'Daniel',
      age: 38,
      avatar: '👨‍👧',
      distance: '12 miles away',
      job: 'Civil engineer',
      lookingFor: 'Marriage',
      about:
        'Single dad. My daughter is my world. Ready for my second chance at love.',
      interests: ['Family', 'Church', 'BBQ'],
      prompts: [
        {
          q: 'I’m looking for',
          a: 'Someone who loves like it’s the last time',
        },
      ],
      photos: [
        '👨‍👧 With a little girl at a park',
        '🍖 BBQ tongs, big smile',
        '🤵 Suit at an event',
      ],
      verified: true,
      joined: '3 weeks ago',
      chatTime: 'Today 7:03 AM',
      messages: [
        t('good morning my love ☀️ i dreamt about you again'),
        m('it’s been 4 days 😭'),
        t(
          'i know it’s fast. my daughter asked who’s making daddy smile so much 🥹'
        ),
        t(
          'she’s been really sick lately so i barely sleep. but talking to you heals me'
        ),
      ],
      answer: 'scam',
      explanation:
        '“My love” after four days, and the sick child gets mentioned early, so that when the hospital bill appears, you already feel involved. Love-bombing plus a planted emergency.',
    },
  ],
  // ───────────── Day 5 ─────────────
  [
    {
      name: 'Zara',
      age: 29,
      avatar: '🌮',
      distance: '1 mile away',
      job: 'Nurse practitioner',
      lookingFor: 'Long-term',
      about: 'Terrible texter, elite in person. It’s a gift and a curse.',
      interests: ['Tacos', 'Salsa dancing', 'Sleeping in'],
      prompts: [
        {
          q: 'We’ll get along if',
          a: 'You don’t need 3 weeks of “haha yeah” before meeting',
        },
      ],
      photos: [
        '🌮 Three tacos, zero regrets',
        '💃 Salsa class, mid-spin, blurry',
        '😴 Asleep on a couch, clearly taken by a friend',
      ],
      verified: true,
      joined: '1 month ago',
      chatTime: 'Today 5:47 PM',
      messages: [
        t('i’m gonna be honest i’m horrible at texting'),
        t('like i will reply to this in 4 business days'),
        m('lol noted'),
        t(
          'so let’s skip the 2 weeks of “haha yeah” and get tacos wednesday. i’ll text you the address. eventually.'
        ),
      ],
      answer: 'love',
      explanation:
        'Short on texting, quick to meet in person. Scammers are the opposite: endless texting, never meeting.',
    },
    {
      name: 'Noah',
      age: 30,
      avatar: '🪖',
      distance: '6,300 miles away',
      job: 'Army officer (deployed)',
      lookingFor: 'Marriage',
      about:
        'Serving my country. Coming home soon to find my forever. Loyalty means everything.',
      interests: ['Fitness', 'Faith', 'Family'],
      prompts: [
        { q: 'Dating me is like', a: 'Waiting for a soldier to come home 💔' },
      ],
      photos: [
        '🪖 In uniform, posed',
        '🇺🇸 Flag in the background',
        '🐕 Kneeling next to a military dog',
      ],
      verified: false,
      joined: '1 week ago',
      chatTime: 'Today 4:12 AM',
      messages: [
        t('i’ve never connected with someone this fast. is that crazy?'),
        m('kinda'),
        t(
          'i know we haven’t met but i see a future with you. i already told my mom about you'
        ),
        t(
          'can’t wait till my deployment ends. you’re what keeps me going out here 💔'
        ),
      ],
      answer: 'scam',
      explanation:
        'The “deployed soldier” is one of the most common romance scams (often using stolen photos of real soldiers). Future plans and “told my mom” after a week is fast-forward love-bombing.',
    },
    {
      name: 'Kenji',
      age: 31,
      avatar: '🍝',
      distance: '3 miles away',
      job: 'Sound engineer',
      lookingFor: 'Someone who eats seconds',
      about:
        'I make a dangerous lasagna. Dangerous as in good. Not as in the fire department knows me. Anymore.',
      interests: ['Cooking', 'Music', 'Potlucks'],
      prompts: [{ q: 'My most controversial take', a: 'Lasagna is a cake' }],
      photos: [
        '🍝 Lasagna the size of a suitcase',
        '🎧 At a mixing desk',
        '🧑‍🤝‍🧑 Big group potluck, everyone mid-laugh',
      ],
      verified: true,
      joined: '2 months ago',
      chatTime: 'Today 7:58 PM',
      messages: [
        t(
          'your profile says “looking for someone who can cook” so you need to know about my lasagna'
        ),
        t('it has 9 layers. it has a name. her name is Linda.'),
        m('i need to meet Linda'),
        t(
          'my friends do a potluck friday. you’re invited. bring chips. bring nothing. just come meet Linda'
        ),
      ],
      answer: 'love',
      explanation:
        'He read YOUR profile, and he invites you to a group event with his friends. Scammers keep you away from other people.',
    },
    {
      name: 'Valentina',
      age: 27,
      avatar: '🌹',
      distance: '5 miles away',
      job: 'Fashion buyer',
      lookingFor: 'Something serious, no games',
      about:
        'Old-school romantic. I believe in voice notes and good morning texts 🌹',
      interests: ['Fashion', 'Dancing', 'Romance'],
      prompts: [
        { q: 'I’m looking for', a: 'A real gentleman. Rare these days 😌' },
      ],
      photos: [
        '🌹 Red dress, studio lighting',
        '🍷 Wine glass, candlelight',
        '🏝️ Island resort',
      ],
      verified: true,
      joined: '9 days ago',
      chatTime: 'Today 10:33 PM',
      messages: [
        t('you seem like a real gentleman. so rare these days 😌'),
        t('i’m only looking for something serious btw. not games'),
        m('same honestly'),
        t(
          'can we move to whatsapp? i want to send you voice notes 💕 this app doesn’t let me'
        ),
      ],
      answer: 'scam',
      explanation:
        'Hard one. The tell is moving you off the app with a fake reason; most dating apps support voice notes. Combine that with a magazine-perfect profile and “no games” talk.',
    },
    {
      name: 'Andre',
      age: 34,
      avatar: '🌵',
      distance: '2 miles away',
      job: 'Landscape architect',
      lookingFor: 'Long-term',
      about:
        'I name all my plants after retired athletes. Currently own 23 succulents.',
      interests: ['Plants', 'Hiking', 'Bad puns'],
      prompts: [
        { q: 'My love language', a: 'Sending you photos of cool rocks' },
      ],
      photos: [
        '🌵 Holding a cactus named Serena',
        '🥾 Muddy hike, big grin',
        '🧑‍🍳 Grilling with his brothers',
      ],
      verified: true,
      joined: '3 weeks ago',
      chatTime: 'Today 2:26 PM',
      messages: [
        t(
          'do you believe in love at first sight or should i unmatch and rematch'
        ),
        m('lmaooo'),
        t('ok good, it worked'),
        t(
          'real talk though, i’m free sunday afternoon. botanical garden? it’s free and if we hate each other we still saw a cool cactus'
        ),
      ],
      answer: 'love',
      explanation:
        'Corny line, consistent nerdy profile, and a low-pressure public date. This is what normal flirting looks like.',
    },
  ],
  // ───────────── Day 6 ─────────────
  [
    {
      name: 'Ryan',
      age: 35,
      avatar: '🔥',
      distance: '7 miles away',
      job: 'Business owner',
      lookingFor: 'My one and only',
      about:
        'When I’m in, I’m ALL in. Looking for the one. Players need not apply.',
      interests: ['Cars', 'Gym', 'Romance'],
      prompts: [
        { q: 'I’m overly competitive about', a: 'Keeping my woman happy' },
      ],
      photos: [
        '🔥 Shirtless at sunset',
        '🏎️ Sports car, aviators',
        '🍾 VIP section, bottle service',
      ],
      verified: false,
      joined: '5 days ago',
      chatTime: 'Today 1:01 AM',
      messages: [
        t(
          'you’re literally perfect. i’m deleting all my other matches rn. done.'
        ),
        m('we’ve talked for an hour'),
        t(
          'when you know you know 😤 i want you to delete yours too. i don’t share'
        ),
        t(
          'and don’t tell your friends about us yet. they’ll get jealous and try to ruin it'
        ),
      ],
      answer: 'scam',
      explanation:
        'Isolation is the tell: “delete your matches” plus “don’t tell your friends.” Your friends are the ones who would spot the scam (or the toxic partner).',
    },
    {
      name: 'Priya',
      age: 27,
      avatar: '🎤',
      distance: '2 miles away',
      job: 'UX researcher',
      lookingFor: 'A duet partner',
      about:
        'Will absolutely ruin a Whitney Houston song at karaoke. Professionally curious about everything.',
      interests: ['Karaoke', 'Dumplings', 'True crime podcasts'],
      prompts: [
        { q: 'My sister would describe me as', a: '“Too much, in a good way”' },
      ],
      photos: [
        '🎤 Karaoke, eyes closed, fully committed',
        '👭 With her sister, matching pajamas',
        '🥟 Dumpling-making class',
      ],
      verified: true,
      joined: '1 month ago',
      chatTime: 'Today 9:14 PM',
      messages: [
        t(
          'i told my sister about you and she said “do NOT scare him off” so i’m being SO normal right now'
        ),
        t('normal person question: do you like karaoke'),
        m('i love karaoke'),
        t(
          'my coworkers do karaoke thursdays. come?? you can watch me destroy “I Wanna Dance With Somebody” in real time'
        ),
      ],
      answer: 'love',
      explanation:
        'Her sister is in her photos and her story, and the invite includes her coworkers. Real lives have real people in them.',
    },
    {
      name: 'Olivia',
      age: 29,
      avatar: '🧘',
      distance: '4 miles away',
      job: 'Yoga instructor & trader',
      lookingFor: 'A partner to grow with',
      about:
        'Hot yoga, cold brew, and financial freedom ✨ Abundance mindset only',
      interests: ['Yoga', 'Crypto', 'Self-growth'],
      prompts: [
        {
          q: 'Green flag I look for',
          a: 'Someone who invests in themselves 📈',
        },
      ],
      photos: [
        '🧘 Yoga pose on a cliff edge',
        '☕ Latte and a laptop with charts',
        '🌴 Bali-style villa pool',
      ],
      verified: true,
      joined: '2 weeks ago',
      chatTime: 'Today 11:59 AM',
      messages: [
        t('ok you’re so handsome i just fell out of tree pose 🙈'),
        m('hope you’re ok lol'),
        t('my ego isn’t 😂 what do you do on weekends?'),
        t(
          'my mentor taught me a trading strategy that’s been 10x-ing for me. i could show you sometime if you want 😇 no pressure'
        ),
      ],
      answer: 'scam',
      explanation:
        'Flirty and fun, then: “my mentor’s strategy,” “10x,” and “no pressure.” Romance + investment tips = the scam that steals the most money worldwide.',
    },
    {
      name: 'Jordan',
      age: 30,
      avatar: '🎬',
      distance: '3 miles away',
      job: 'Paralegal',
      lookingFor: 'Someone with terrible taste in movies',
      about:
        'My favourite movie has a 12% rating and I will defend it in court.',
      interests: ['Bad movies', 'Bowling', 'Cooking'],
      prompts: [
        {
          q: 'I’m convinced that',
          a: 'Every movie is better with a snack you snuck in',
        },
      ],
      photos: [
        '🎬 Holding a DVD of a famously bad movie',
        '🎳 Gutter ball, mid-scream',
        '🍝 Spaghetti at a family dinner',
      ],
      verified: false,
      joined: '2 weeks ago',
      chatTime: 'Today 10:20 PM',
      messages: [
        t(
          'you put the worst movie of all time as your favourite and honestly that’s the most romantic thing that’s ever happened to me'
        ),
        m('it’s a masterpiece'),
        t(
          'it IS. the cinema bar is showing it saturday. i will quote every line. you’ve been warned'
        ),
      ],
      answer: 'love',
      explanation:
        'Specific reference to your profile, a real event, a real place. Unverified, but nothing here asks you for anything.',
    },
    {
      name: 'Mia',
      age: 22,
      avatar: '🦋',
      distance: '8 miles away',
      job: 'Student',
      lookingFor: 'Chat & see',
      about:
        'Lowkey shy until I’m not 🦋 my phone is broken so I’m on my iPad lol',
      interests: ['Music', 'Shopping', 'TikTok'],
      prompts: [{ q: 'The way to win me over is', a: 'Talk to me all day 🥺' }],
      photos: [
        '🦋 Selfie with butterfly filter',
        '🌆 City at night, face half hidden',
      ],
      verified: false,
      joined: '2 days ago',
      chatTime: 'Today 4:20 PM',
      messages: [
        t('hiii ur so cute 😳 i never message first'),
        m('lucky me lol'),
        t(
          'lucky u 😌 my phone is getting fixed so i’m on my ipad, can’t do calls rn 🥲'
        ),
        t('but we can text all day 💗 what’s ur number?'),
      ],
      answer: 'scam',
      explanation:
        'A built-in excuse to never call (it’s even in the bio), wanting your number fast, and almost nothing real in the profile.',
    },
  ],
  // ───────────── Day 7 ─────────────
  [
    {
      name: 'Malik',
      age: 28,
      avatar: '🎓',
      distance: '2 miles away',
      job: 'Software tester',
      lookingFor: 'Long-term',
      about:
        'Professional bug finder. Amateur chef. Will lose to you at chess on purpose (lie).',
      interests: ['Chess', 'Cooking', 'Basketball'],
      prompts: [
        {
          q: 'We’re the same type of weird if',
          a: 'You still remember your high school locker code',
        },
      ],
      photos: [
        '♟️ Chess in the park with old men',
        '🏀 Mid-layup, very blurry',
        '🎓 Graduation with his whole family',
      ],
      verified: true,
      joined: '1 month ago',
      chatTime: 'Today 6:39 PM',
      messages: [
        t('i’m not saying “hey” because 400 people already did'),
        t(
          'instead: i’m pretty sure we went to the same high school. did you have Mr. Patel for chem? the one who cried during the periodic table song'
        ),
        m('OMG HE CRIED EVERY YEAR'),
        t(
          'EVERY YEAR. we need to catch up. there’s an alumni thing at the bar on main next week'
        ),
      ],
      answer: 'love',
      explanation:
        'A shared real memory you can verify, plus a public group event. Scammers can’t fake a crying chemistry teacher.',
    },
    {
      name: 'Grace',
      age: 33,
      avatar: '🎂',
      distance: '4,200 miles away',
      job: 'Nurse (travel contract)',
      lookingFor: 'Someone kind',
      about: 'Kind heart, tired eyes 💙 travel nurse, always somewhere new',
      interests: ['Caring for others', 'Faith', 'Sunsets'],
      prompts: [
        {
          q: 'A random fact I love',
          a: 'Nobody ever remembers my birthday 🥲',
        },
      ],
      photos: [
        '💙 Selfie in scrubs',
        '🌅 Sunset on a pier',
        '🎂 Cupcake with one candle',
      ],
      verified: false,
      joined: '6 days ago',
      chatTime: 'Today 11:48 PM',
      messages: [
        t('you have the kindest eyes i’ve ever seen 🥺'),
        t('sorry if that’s weird. long shift. i get sappy'),
        m('not weird, that’s sweet'),
        t(
          'my birthday is next week and i’m in a new city alone again 😢 no one ever remembers'
        ),
      ],
      answer: 'scam',
      explanation:
        'Sympathy bait, planted even in her prompt. A lonely birthday leads to “would you send me a gift card so I can treat myself?” Far away + no verification + sadness on cue.',
    },
    {
      name: 'Tyler',
      age: 29,
      avatar: '🏈',
      distance: '5 miles away',
      job: 'Personal trainer',
      lookingFor: 'Gym buddy, maybe more',
      about:
        'Leg day every day. Golden retriever energy. Dad jokes included at no extra cost.',
      interests: ['Football', 'Fitness', 'Meal prep'],
      prompts: [{ q: 'I’m known for', a: 'Remembering everyone’s birthday' }],
      photos: [
        '🏈 Throwing a football at a tailgate',
        '🏋️ Spotting a friend at the gym',
        '🐕 Golden retriever kissing his face',
      ],
      verified: true,
      joined: '3 weeks ago',
      chatTime: 'Today 3:15 PM',
      messages: [
        t('ok you’re funny AND cute?? that’s illegal in 4 states'),
        m('which 4'),
        t('the important ones 😤'),
        t(
          'omg wait, can you send me the 6 digit code that just went to your phone? i accidentally typed your number signing into something lol'
        ),
      ],
      answer: 'scam',
      explanation:
        'Great profile, great banter, then the code. That code unlocks YOUR account (messaging, email or bank). Never share it, no matter how cute the request.',
    },
    {
      name: 'Hana',
      age: 26,
      avatar: '🍜',
      distance: '1 mile away',
      job: 'Pastry chef',
      lookingFor: 'Long-term',
      about:
        'I bake for a living so please don’t bring me cupcakes. Bring me soup.',
      interests: ['Ramen', 'Baking', 'Crosswords'],
      prompts: [{ q: 'Worst pickup line I’ve heard', a: 'Pending…' }],
      photos: [
        '🍜 Ramen the size of her head',
        '🥐 Covered in flour at work',
        '🧩 Finished crossword, smug face',
      ],
      verified: false,
      joined: '1 week ago',
      chatTime: 'Today 12:30 PM',
      messages: [
        t('i’m sorry but your opener was so bad i had to reply'),
        t(
          '“do you like soup” is not a pickup line. it’s a question a waiter asks'
        ),
        m('…do you though'),
        t(
          'YES i like soup. ramen tomorrow, 7pm, the place by the station. you’re paying for that line'
        ),
      ],
      answer: 'love',
      explanation:
        'Roasting you, but setting a real time and place. Banter plus a concrete plan is a green flag.',
    },
    {
      name: 'Luke',
      age: 40,
      avatar: '🏡',
      distance: '11 miles away',
      job: 'Architect',
      lookingFor: 'Marriage',
      about:
        'Widower. Lost my wife 3 years ago. Ready to open my heart again. Honesty above all.',
      interests: ['Architecture', 'Sailing', 'Faith'],
      prompts: [
        {
          q: 'A life goal of mine',
          a: 'A beach house for me and my next great love',
        },
      ],
      photos: [
        '🏡 In front of a big modern house',
        '⛵ Sailing, wind in his hair',
        '🤵 Black-and-white portrait',
      ],
      verified: true,
      joined: '2 weeks ago',
      chatTime: 'Today 8:08 PM',
      messages: [
        t('you are a breath of fresh air in a world full of liars 🙏'),
        m('aw thank you'),
        t(
          'i’m retiring early and want to buy a house by the beach for us. too soon? 😅'
        ),
        t('just curious, do you own or rent right now?'),
      ],
      answer: 'scam',
      explanation:
        'A tragic backstory, plans for “us” within days, then a question about your property. He’s measuring your assets, not your compatibility.',
    },
  ],
  // ───────────── Day 8 ─────────────
  [
    {
      name: 'Emma',
      age: 24,
      avatar: '📸',
      distance: '9 miles away',
      job: 'Model',
      lookingFor: 'Someone real',
      about:
        'Travelling for shoots a lot ✈️ the first guy who makes me laugh wins',
      interests: ['Fashion', 'Travel', 'Fitness'],
      prompts: [
        {
          q: 'The way to win me over is',
          a: 'Be the first one who isn’t weird 😂',
        },
      ],
      photos: [
        '📸 Editorial photoshoot',
        '✈️ Airplane window, perfect lighting',
        '🏖️ Beach, Hollywood sunglasses',
      ],
      verified: true,
      joined: '4 days ago',
      chatTime: 'Today 2:02 PM',
      messages: [
        t('lmaooo ur the first guy on here who isn’t weird 😂'),
        m('the bar is that low?'),
        t('underground fr. i’m away on shoots for 2 months tho 🥲'),
        t(
          'u should join my VIP list so we can keep talking, it’s like a $10 thing but u get all my updates 💕'
        ),
      ],
      answer: 'scam',
      explanation:
        'Being away for months plus “it’s only $10” to keep in touch. That small first payment tests whether you’ll pay. Bigger asks follow.',
    },
    {
      name: 'Leo',
      age: 29,
      avatar: '🥞',
      distance: '2 miles away',
      job: 'Bike mechanic',
      lookingFor: 'Long-term',
      about:
        'Breakfast for dinner advocate. Will fix your bike, can’t fix my sleep schedule.',
      interests: ['Cycling', 'Diners', 'Vinyl'],
      prompts: [
        {
          q: 'This year I really want to',
          a: 'Find the best pancakes in the city (17 diners in)',
        },
      ],
      photos: [
        '🥞 Pancake stack at 11pm',
        '🚲 Greasy hands, fixing a wheel',
        '🎶 Record store, holding a weird album',
      ],
      verified: true,
      joined: '2 months ago',
      chatTime: 'Today 9:41 PM',
      messages: [
        t(
          'i need to know your stance on breakfast for dinner. this decides everything'
        ),
        m('pro'),
        t(
          'that’s it. you’re hired. pancakes at the diner on 3rd, thursday 8pm, like criminals'
        ),
      ],
      answer: 'love',
      explanation:
        'Three messages: a silly test, then a specific place and time. Real people want to actually see you.',
    },
    {
      name: 'Isabel',
      age: 31,
      avatar: '💇‍♀️',
      distance: '3 miles away',
      job: 'Speech therapist',
      lookingFor: 'Long-term',
      about:
        'Photos are a year old. I have bangs now. Emotionally I’m the same.',
      interests: ['Pottery', 'Podcasts', 'Brunch'],
      prompts: [
        {
          q: 'I’ll know it’s going well if',
          a: 'You laugh at the bangs and then compliment them',
        },
      ],
      photos: [
        '💇‍♀️ Long hair, before the bangs',
        '🏺 Lopsided pottery bowl',
        '🥂 Brunch with three friends',
      ],
      verified: false,
      joined: 'Today',
      chatTime: 'Today 11:05 AM',
      messages: [
        t(
          'full disclosure: my photos are a year old. i have bangs now. it was a choice. i stand by it. mostly.'
        ),
        m('lol bold'),
        t(
          'if that’s ok with you, coffee saturday so you can see the bangs live? they’re better in person. i think'
        ),
      ],
      answer: 'love',
      explanation:
        'Joined today and unverified, but she tells the truth about her photos up front and wants to meet. Scammers hide the truth; she leads with it.',
    },
    {
      name: 'Aiden',
      age: 32,
      avatar: '🌍',
      distance: '3,900 miles away',
      job: 'Project engineer (working abroad)',
      lookingFor: 'My person',
      about: 'Working overseas for now. Old soul. I believe in fate.',
      interests: ['Reading', 'Travel', 'Poetry'],
      prompts: [
        {
          q: 'I believe',
          a: 'The right person can show up anywhere, even on an app',
        },
      ],
      photos: [
        '🌍 On a construction site abroad',
        '📖 Reading by a window',
        '🌧️ Moody rain shot',
      ],
      verified: false,
      joined: '1 week ago',
      chatTime: 'Today 3:37 AM',
      messages: [
        t(
          'can i be honest? i googled “how to tell someone you like them after 2 days”'
        ),
        t(
          'the internet said don’t. but i’ve never felt this way. you’re my person'
        ),
        m('that’s… really fast'),
        t(
          'i know 🥺 i’m stuck working abroad but i’m saving every penny to come see you. whatever it takes'
        ),
      ],
      answer: 'scam',
      explanation:
        'Cute, but it’s love-bombing (“my person” in 2 days) from someone who can’t meet. And “saving every penny to come see you” sets up asking YOU for the ticket money.',
    },
    {
      name: 'Chloe',
      age: 27,
      avatar: '🌳',
      distance: '1 mile away',
      job: 'Social worker',
      lookingFor: 'Something healthy',
      about:
        'Emotionally available (my therapist confirmed). Into long walks, short arguments.',
      interests: ['Walks', 'Podcasts', 'Iced coffee'],
      prompts: [
        {
          q: 'My most irrational fear',
          a: 'People who walk slowly in front of me',
        },
      ],
      photos: [
        '🌳 Park bench, iced coffee',
        '🐕 Walking someone else’s dog',
        '🎉 Group birthday photo, eyes closed',
      ],
      verified: true,
      joined: '5 weeks ago',
      chatTime: 'Today 7:12 PM',
      messages: [
        t(
          'your bio says “emotionally available” and my therapist says that’s rare so i’m here'
        ),
        m('lmao what does your therapist say about me'),
        t(
          'she said “go for a walk with him, in public, in daylight” so… park sunday at 2? very healthy. she’ll be thrilled'
        ),
      ],
      answer: 'love',
      explanation:
        'Funny AND safety-minded: public, daylight, a set time. That’s someone who wants this to go well for both of you.',
    },
  ],
  // ───────────── Day 9 ─────────────
  [
    {
      name: 'Jasmine',
      age: 28,
      avatar: '✨',
      distance: '6 miles away',
      job: 'Real estate',
      lookingFor: 'My husband',
      about:
        'Not like other girls on here ✨ I know what I want: loyalty, ambition, stability.',
      interests: ['Real estate', 'Fitness', 'Manifesting'],
      prompts: [
        { q: 'My non-negotiable', a: 'A man who has his finances together 💯' },
      ],
      photos: [
        '✨ Golden hour glam shot',
        '🏠 Showing a luxury home',
        '💪 Gym, perfect lighting',
      ],
      verified: true,
      joined: '10 days ago',
      chatTime: 'Today 10:51 PM',
      messages: [
        t('your energy is so rare 😌✨ i can tell you have a good heart'),
        m('you can tell from 3 messages?'),
        t('i’m very intuitive 😌'),
        t(
          'so where do you work? do you have savings or nah lol jk 😂 …unless?'
        ),
      ],
      answer: 'scam',
      explanation:
        'The “lol jk” doesn’t cancel the question. Generic flattery (“your energy”) plus probing your savings is a scammer qualifying you as a target.',
    },
    {
      name: 'Ben',
      age: 33,
      avatar: '🎳',
      distance: '2 miles away',
      job: 'Librarian',
      lookingFor: 'Long-term',
      about: 'My best friend made this profile. I approved 60% of it.',
      interests: ['Bowling', 'Sci-fi', 'Baking bread'],
      prompts: [
        {
          q: 'My best friend would say',
          a: '“He’s a catch, he just doesn’t know it”',
        },
      ],
      photos: [
        '🎳 Bowling with a friend, both wearing ugly shoes',
        '🍞 Holding a loaf of sourdough like a baby',
        '📚 Reading in a hammock',
      ],
      verified: true,
      joined: '2 days ago',
      chatTime: 'Today 8:30 PM',
      messages: [
        t(
          'ok my best friend made me download this app and i’ve been on here for 2 hours and you’re the only person i want to talk to. that’s the pitch'
        ),
        t(
          'she’s also making me ask: bowling saturday? she’s coming with her boyfriend so it’s a double date. you’re safe. i’m the dangerous one (at bowling)'
        ),
      ],
      answer: 'love',
      explanation:
        'A double date with his friend is about as safe a first meet as it gets. Joined 2 days ago, but there are real people all over his story.',
    },
    {
      name: 'Nathan',
      age: 36,
      avatar: '🌉',
      distance: '5 miles away',
      job: 'Civil engineer',
      lookingFor: 'Long-term',
      about:
        'Building bridges for a living. Looking for someone to build a life with.',
      interests: ['Engineering', 'Hiking', 'Tech'],
      prompts: [{ q: 'I geek out on', a: 'Privacy & cybersecurity 🔐' }],
      photos: [
        '🌉 Hard hat in front of a bridge',
        '🥾 Hiking trail',
        '💻 Laptop at a café',
      ],
      verified: true,
      joined: '3 weeks ago',
      chatTime: 'Today 9:09 PM',
      messages: [
        t('wow you’re beautiful. like, actually. not app-beautiful'),
        m('what’s app-beautiful lol'),
        t('filters 😂 anyway this app isn’t secure, people read everything'),
        t(
          'download “SecureLink Chat” instead? when it asks for screen sharing & access just tap allow, it’s for the encryption 🔐'
        ),
      ],
      answer: 'scam',
      explanation:
        'Using “security” as the excuse is clever. A chat app that needs screen sharing and full access is a remote-control tool: they can watch you open your bank app.',
    },
    {
      name: 'Aisha',
      age: 25,
      avatar: '🐟',
      distance: '3 miles away',
      job: 'Marine biology grad student',
      lookingFor: 'Long-term',
      about: 'I study fish. I will judge your fish photo, scientifically.',
      interests: ['Diving', 'Sushi', 'Documentaries'],
      prompts: [
        {
          q: 'Instantly swipe right if',
          a: 'You have a fish pic and you’re WAY too proud of it',
        },
      ],
      photos: [
        '🤿 Scuba gear, thumbs up',
        '🐠 Pointing at an aquarium tank, delighted',
        '🍣 Sushi with lab friends',
      ],
      verified: false,
      joined: '3 weeks ago',
      chatTime: 'Today 6:06 PM',
      messages: [
        t(
          'i’m gonna be so real, i matched with you because you’re holding a fish in pic 2 and i respect a man who is that proud of a fish'
        ),
        t('what’s his name'),
        m('i ate him'),
        t(
          'oh. that’s dark. i’m in. sushi friday? i’ll explain why that was a bad idea'
        ),
      ],
      answer: 'love',
      explanation:
        'She’s literally into fish and her profile proves it. Specific, funny, and she suggests meeting.',
    },
    {
      name: 'Carlos',
      age: 34,
      avatar: '🛫',
      distance: '2,300 miles away',
      job: 'Airline pilot',
      lookingFor: 'Something real',
      about:
        'Pilot. Always flying, rarely landing in love. Maybe you change that.',
      interests: ['Aviation', 'Travel', 'Fine dining'],
      prompts: [
        {
          q: 'My most spontaneous moment',
          a: 'Booked a flight to see a girl. Long story.',
        },
      ],
      photos: [
        '🛫 In a cockpit, uniform',
        '🌆 Hotel rooftop',
        '🍷 Fancy dinner, solo',
      ],
      verified: true,
      joined: '8 days ago',
      chatTime: 'Today 1:44 PM',
      messages: [
        t('your smile could end wars 😍 i mean it'),
        m('stop 😭'),
        t('i’m landing in your city next week. dinner? 😏'),
        t(
          'ugh my bank card got blocked abroad again 🙄 anyway what are you doing friday'
        ),
      ],
      answer: 'scam',
      explanation:
        'Subtle. “My card got blocked” drops in casually, so later “can you cover the hotel / dinner / fee, I’ll pay you back” sounds normal. Plans that come with planted money problems are a pattern.',
    },
  ],
  // ───────────── Day 10 ─────────────
  [
    {
      name: 'Tess',
      age: 30,
      avatar: '🐶',
      distance: '1 mile away',
      job: 'Dental hygienist',
      lookingFor: 'Long-term',
      about:
        'I’m a 7 but I cry at bread commercials. I will compliment your teeth.',
      interests: ['Dogs', 'Baking', 'Reality TV'],
      prompts: [
        {
          q: 'I cry at',
          a: 'Bread commercials, dog videos, and literally any wedding',
        },
      ],
      photos: [
        '🐶 Dog park, face full of fur',
        '🍞 Banana bread, slightly burnt',
        '😭 Crying at a friend’s wedding',
      ],
      verified: true,
      joined: '1 month ago',
      chatTime: 'Today 4:58 PM',
      messages: [
        t(
          'you can’t put “i’m a 10 but i cry at dog videos” and expect me not to reply'
        ),
        t('i’m a 7 but i cry at bread commercials. we’re basically soulmates'),
        m('the bread commercials ARE emotional'),
        t(
          'RIGHT. dog park date sunday? bring tissues. both of us will need them'
        ),
      ],
      answer: 'love',
      explanation:
        'She’s riffing on YOUR bio, her profile matches her messages, and the date is public. Soft and genuine.',
    },
    {
      name: 'Michael',
      age: 45,
      avatar: '🎁',
      distance: '5,600 miles away',
      job: 'Import/export businessman',
      lookingFor: 'My angel',
      about:
        'Successful businessman. Generous. God-fearing. I treat my woman like a princess 👑',
      interests: ['Business', 'Faith', 'Gifts'],
      prompts: [{ q: 'My love language', a: 'Surprise gifts 🎁' }],
      photos: [
        '🎁 Holding a gift box, big smile',
        '🏢 Office with city skyline',
        '🤵 Suit, studio portrait',
      ],
      verified: false,
      joined: '5 days ago',
      chatTime: 'Today 6:30 AM',
      messages: [
        t('my angel 😇 god sent you to me'),
        m('we’ve been talking since yesterday'),
        t(
          'and it feels like years 🥹 i want to send you a surprise gift, something special'
        ),
        t('just send me your full name and home address for the courier ❤️'),
      ],
      answer: 'scam',
      explanation:
        'The “gift” never arrives, but a “customs fee” request does. Plus you’ve now handed your home address to a stranger. Love-bombing from day one.',
    },
    {
      name: 'Jessica',
      age: 26,
      avatar: '😏',
      distance: '4 miles away',
      job: 'Bartender',
      lookingFor: 'Fun, maybe more',
      about:
        'I make strong drinks and stronger opinions. Will quiz you on the first date.',
      interests: ['Quizzes', 'Cocktails', 'Astrology'],
      prompts: [
        {
          q: 'Let’s make sure we’re on the same page about',
          a: 'Compatibility tests are science 🔮',
        },
      ],
      photos: [
        '🍸 Behind the bar, mid-pour',
        '🔮 Tarot cards on a table',
        '💃 Dancing at a wedding',
      ],
      verified: true,
      joined: '2 weeks ago',
      chatTime: 'Today 12:12 AM',
      messages: [
        t('ok you’re cute. we can be besties 😏 jk. unless 👀'),
        m('unless what'),
        t('unless you pass my compatibility test 🔮'),
        t(
          'q1: your mom’s maiden name. q2: your first pet’s name. q3: street you grew up on. go 😌'
        ),
      ],
      answer: 'scam',
      explanation:
        'No money asked, which makes it sneaky. Those are the security questions banks and email use. Answer them and someone can reset your passwords.',
    },
    {
      name: 'Sean',
      age: 31,
      avatar: '🧘‍♂️',
      distance: '2 miles away',
      job: 'Firefighter',
      lookingFor: 'Long-term',
      about:
        'My sister does yoga and I do whatever my sister says. She said make a profile.',
      interests: ['Cooking', 'Yoga (forced)', 'Board games'],
      prompts: [
        {
          q: 'My family would describe me as',
          a: '“Big softie, bad at Monopoly”',
        },
      ],
      photos: [
        '🧘‍♂️ Failing a yoga pose next to his sister',
        '🚒 Station BBQ with his crew',
        '🎲 Losing at Monopoly, visibly upset',
      ],
      verified: true,
      joined: '6 days ago',
      chatTime: 'Today 7:47 PM',
      messages: [
        t(
          'hey so my sister Maya says she knows you from yoga?? she told me to message you and i’m honestly scared of her'
        ),
        t(
          'she says you’re nice. i trust her judgement on everything except pineapple'
        ),
        m('omg Maya!! she’s the best'),
        t(
          'she is. coffee? she says she can come if it’s weird. honestly she wants to come anyway'
        ),
      ],
      answer: 'love',
      explanation:
        'A mutual connection you can check (and you just did). Real people come with real friends and family.',
    },
    {
      name: 'Ava',
      age: 29,
      avatar: '🏠',
      distance: '7 miles away',
      job: 'Interior designer',
      lookingFor: 'Something real',
      about: 'Homebody with big dreams. I make every space feel like home 🏠',
      interests: ['Design', 'Wine nights', 'Financial independence'],
      prompts: [
        { q: 'A life goal of mine', a: 'Never depending on a bank again 😌' },
      ],
      photos: [
        '🏠 Beautiful living room, perfect lighting',
        '🍷 Wine on a balcony',
        '🛋️ On a velvet couch with a laptop',
      ],
      verified: true,
      joined: '12 days ago',
      chatTime: 'Today 10:10 PM',
      messages: [
        t('i’ve literally never felt this before, is that crazy?'),
        m('kinda yes lol'),
        t('i know 🥺 but you feel like home. i don’t say that'),
        t(
          'random but i don’t trust banks so i keep everything in crypto lol, it’s been really good to me 😌 have you ever tried it?'
        ),
      ],
      answer: 'scam',
      explanation:
        'Intense feelings fast, then the topic shifts to crypto with “have you tried it?” Her prompt hinted at it too. This is how investment-romance scams open.',
    },
  ],
];

export const getCardsForDay = (day: number): Card[] => {
  const index =
    (((day - 1) % PUZZLES.length) + PUZZLES.length) % PUZZLES.length;
  return PUZZLES[index] ?? [];
};
