export interface ChapterMeta {
  id: number;
  shortTitle: string;
  title: string;
  kicker: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  summary: string;
  detailNote: string;
}

export interface LittleThingCard {
  id: string;
  number: string;
  prompt: string;
  message: string;
}

export interface ConstellationStar {
  id: string;
  label: string;
  title: string;
  message: string;
  /** Percentage position on the night-sky canvas before heart formation */
  scatter: { x: number; y: number };
  /** Percentage position forming the glowing heart constellation */
  heart: { x: number; y: number };
  delay: number;
}

export interface TrackConfig {
  id: string;
  title: string;
  artist: string;
  /**
   * Public path to the bundled MP3 asset (files inside /public are served at root).
   */
  src: string;
  /** Original filename requested for reference */
  originalFilename: string;
  /** Excerpt start time in seconds. Tuned to natural beat/phrase entry. */
  startTime: number;
  /** Excerpt end time in seconds. Tuned to natural phrase resolution. */
  endTime: number;
  /** Soft fade-in duration in seconds */
  fadeInSec: number;
  /** Soft fade-out duration in seconds */
  fadeOutSec: number;
  excerptNote: string;
}

export interface SecretHeartItem {
  id: string;
  label: string;
  initialPos: { x: number; y: number };
  size: number;
  driftDelay: number;
  note: string;
}

export const STORYBOOK_CONFIG = {
  title: 'SPECIAL',
  subtitle: '365 Days of Little Moments',
  recipientName: 'Loly',
  dates: {
    startDisplay: 'December 20, 2025',
    anniversaryDisplay: 'December 20, 2026',
    /**
     * Local-time ISO string without timezone offset so the elapsed-time counter
     * starts cleanly at midnight on December 20, 2025 for the viewer.
     */
    startIso: '2025-12-20T00:00:00',
  },
  openingButtonLabel: 'Open Our Story',
  chapters: [
    {
      id: 0,
      shortTitle: 'The Start',
      title: 'How It All Started',
      kicker: 'Chapter One',
    },
    {
      id: 1,
      shortTitle: 'Timeline',
      title: 'Our Timeline',
      kicker: 'Chapter Two',
    },
    {
      id: 2,
      shortTitle: 'Little Things',
      title: 'Little Things',
      kicker: 'Chapter Three',
    },
    {
      id: 3,
      shortTitle: 'Constellation',
      title: 'A Little Constellation',
      kicker: 'Chapter Four',
    },
    {
      id: 4,
      shortTitle: 'Soundtrack',
      title: 'Our Soundtrack',
      kicker: 'Chapter Five',
    },
    {
      id: 5,
      shortTitle: 'A Secret',
      title: 'A Secret for You',
      kicker: 'Chapter Six',
    },
    {
      id: 6,
      shortTitle: 'One More Year',
      title: 'One More Year?',
      kicker: 'Chapter Seven',
    },
  ] as ChapterMeta[],

  chapterOne: {
    openingParagraphs: [
      'Funny how the smallest things can lead to something so special.',
      'We were in the same group, just two people who happened to be there.',
      'Then one day, you posted a story, and I decided to reply with something completely random...',
    ],
    speechBubble: 'Pickles are more important than falafel.',
    bubbleEasterEgg: 'Still the best random reply I have ever sent.',
    closingParagraphs: [
      'And somehow, that silly little conversation turned into something I never expected.',
      "Who would've thought that a random reply would become the beginning of my favorite story?",
    ],
  },

  chapterTwo: {
    intro: 'Two moments that quietly changed everything.',
    entries: [
      {
        id: 'dec-20',
        date: 'December 20, 2025',
        title: 'The Day It All Began',
        summary: 'An ordinary day, a random reply, and a conversation that started something beautiful.',
        detailNote: 'One story reply, one silly sentence, and suddenly there was a whole new favorite person to talk to.',
      },
      {
        id: 'sep-22',
        date: 'September 22, 2026',
        title: 'The Moment We Finally Said It',
        summary:
          "Remember how nervous we both were? So many feelings, so many thoughts, and two people trying to find the right words. I'll always remember that moment. I'm really glad we found the courage to say what was in our hearts.",
        detailNote: 'Everything felt a little brighter the moment both of us finally let the truth out.',
      },
    ] as TimelineEntry[],
  },

  chapterThree: {
    intro: 'Tap each little card to turn it over and read a quiet note.',
    cards: [
      {
        id: 'lt-1',
        number: '01',
        prompt: 'Tap to open',
        message: 'Our random conversations that somehow never get boring.',
      },
      {
        id: 'lt-2',
        number: '02',
        prompt: 'Tap to open',
        message: 'The silly jokes that only we understand.',
      },
      {
        id: 'lt-3',
        number: '03',
        prompt: 'Tap to open',
        message: 'The little moments that make ordinary days better.',
      },
      {
        id: 'lt-4',
        number: '04',
        prompt: 'Tap to open',
        message: 'The way you can make me smile without even trying.',
      },
      {
        id: 'lt-5',
        number: '05',
        prompt: 'Tap to open',
        message: 'The fact that knowing you has made my world brighter.',
      },
    ] as LittleThingCard[],
  },

  chapterFour: {
    intro: 'Tap all six glowing stars to uncover what each one holds.',
    revealCaption: 'Six little reasons, one very special person.',
    stars: [
      {
        id: 'star-1',
        label: 'Star 1',
        title: 'Your Kindness',
        message: 'Your kindness makes the world feel a little softer.',
        scatter: { x: 18, y: 24 },
        heart: { x: 34, y: 24 },
        delay: 0,
      },
      {
        id: 'star-2',
        label: 'Star 2',
        title: 'Your Humor',
        message: 'You make even the most ordinary moments fun.',
        scatter: { x: 80, y: 20 },
        heart: { x: 66, y: 24 },
        delay: 0.4,
      },
      {
        id: 'star-3',
        label: 'Star 3',
        title: 'Your Personality',
        message: "There's something about the way you are that makes you unforgettable.",
        scatter: { x: 48, y: 40 },
        heart: { x: 50, y: 39 },
        delay: 0.8,
      },
      {
        id: 'star-4',
        label: 'Star 4',
        title: 'Your Support',
        message: "You've been there for me in ways you might not even realize.",
        scatter: { x: 20, y: 66 },
        heart: { x: 22, y: 48 },
        delay: 1.2,
      },
      {
        id: 'star-5',
        label: 'Star 5',
        title: 'Your Presence',
        message: 'Just having you around makes a difference.',
        scatter: { x: 78, y: 64 },
        heart: { x: 78, y: 48 },
        delay: 1.6,
      },
      {
        id: 'star-6',
        label: 'Star 6',
        title: 'Your Uniqueness',
        message: "There's simply no one quite like you, and that's what makes you special.",
        scatter: { x: 50, y: 78 },
        heart: { x: 50, y: 79 },
        delay: 2.0,
      },
    ] as ConstellationStar[],
  },

  /**
   * Editable soundtrack playlist. Add additional TrackConfig entries to expand
   * the playlist in the future.
   */
  soundtrack: {
    intro: 'A selected excerpt chosen just for this page. Press play whenever you like.',
    tracks: [
      {
        id: 'love-you-like-a-love-song',
        title: 'Love You Like A Love Song',
        artist: 'Selena Gomez & The Scene',
        src: '/assets/aistudio/Selena_Gomez___The_Scene_-_Love_You_Like_A_Love_Song_MP3_320K__b6ce36fb.mp3',
        originalFilename: 'Selena Gomez _ The Scene - Love You Like A Love Song(MP3_320K).mp3',
        startTime: 20,
        endTime: 73.4,
        fadeInSec: 0.8,
        fadeOutSec: 2.2,
        excerptNote: 'Selected excerpt',
      },
    ] as TrackConfig[],
  },

  chapterSix: {
    lockedMessage: "There's something special waiting for you...",
    helperHint: 'Collect all six floating hearts to unlock the message.',
    unlockedMessage:
      "Loly, you make my life better in ways I can't fully explain. I'm really lucky to have you in my life.",
    hearts: [
      { id: 'h-1', label: 'Heart 1', initialPos: { x: 16, y: 20 }, size: 48, driftDelay: 0, note: 'One smile saved.' },
      { id: 'h-2', label: 'Heart 2', initialPos: { x: 82, y: 18 }, size: 44, driftDelay: 0.7, note: 'A warm thought.' },
      { id: 'h-3', label: 'Heart 3', initialPos: { x: 12, y: 54 }, size: 46, driftDelay: 1.2, note: 'Little sparkle.' },
      { id: 'h-4', label: 'Heart 4', initialPos: { x: 86, y: 52 }, size: 50, driftDelay: 0.4, note: 'Quiet magic.' },
      { id: 'h-5', label: 'Heart 5', initialPos: { x: 24, y: 80 }, size: 44, driftDelay: 1.6, note: 'Almost there.' },
      { id: 'h-6', label: 'Heart 6', initialPos: { x: 76, y: 82 }, size: 46, driftDelay: 0.9, note: 'Unlocked!' },
    ] as SecretHeartItem[],
  },

  chapterSeven: {
    letterParagraphs: [
      'Loly,',
      "I don't know exactly what the future holds, but I know one thing...",
      "I'm really grateful that a random conversation brought you into my life.",
      'You made my days brighter, my thoughts more positive, and my world a little happier.',
      "From that silly conversation about pickles and falafel to all the little moments we've shared, I'm glad every bit of this story happened.",
      'Thank you for being you.',
      "And if there's one thing I wish for, it's that we get to create many more beautiful memories together.",
      'Because this was never just about the first 365 days.',
      "It's about everything that comes next.",
      'Happy One Year, Loly.',
      'You are, and always will be, someone truly special to me. ❤️',
      'I love you',
    ],
    question: 'Ready for another year of memories?',
    buttonPrimary: 'Of course! 💜',
    buttonSecondary: 'Always! ✨',
    celebrationReveal: "Then let's make the next chapter even more special.",
    replayButton: 'Read Our Story Again',
  },

  hiddenSurprises: [
    'Just a little reminder: you are genuinely appreciated.',
    'If you are reading this, I hope it made you smile.',
    'Still glad I replied to that story.',
    'Tiny secret: every page here was made with you in mind.',
    'Favorite plot twist of the year: meeting you.',
  ],
};
