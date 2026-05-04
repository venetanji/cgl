export interface Level {
  n: number;
  title: string;
  short: string;
  badge: string;
  skillsListening: number;
  skillsSpeaking: number;
  skillsReading: number;
  skillsWriting: number;
  inDevelopment?: boolean;
}

export interface Stage {
  n: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  metaphor: string;
  art: string;
  blurb: string;
  purpose: string;
  levels: Level[];
}

export const STAGES: readonly Stage[] = [
  {
    n: 1,
    title: 'Socialization',
    subtitle: 'STAGE 1 · LEVEL 1',
    metaphor: 'The seed',
    art: '/assets/stages/stage-1.svg',
    blurb: 'Children learn that English is for connecting with people.',
    purpose:
      'To ensure a student possesses absolute basic English language and learning skills.',
    levels: [
      {
        n: 1,
        title: 'Words & Letters',
        short: 'Words & Letters',
        badge: 'participator',
        skillsListening: 11,
        skillsSpeaking: 11,
        skillsReading: 5,
        skillsWriting: 5,
      },
    ],
  },
  {
    n: 2,
    title: 'The CGL Reading Method',
    subtitle: 'STAGE 2 · LEVELS 2–3',
    metaphor: 'The sapling',
    art: '/assets/stages/stage-2.svg',
    blurb: 'The CGL Reading Method takes root.',
    purpose: 'A student learns to read and write properly and accurately in English.',
    levels: [
      {
        n: 2,
        title: 'Letters & Sounds',
        short: 'Letters & Sounds',
        badge: 'performer',
        skillsListening: 7,
        skillsSpeaking: 7,
        skillsReading: 5,
        skillsWriting: 5,
      },
      {
        n: 3,
        title: 'Words & Meanings',
        short: 'Words & Meanings',
        badge: 'practicer',
        skillsListening: 21,
        skillsSpeaking: 21,
        skillsReading: 15,
        skillsWriting: 15,
      },
    ],
  },
  {
    n: 3,
    title: 'Depth, Perspective, Character & Setting',
    subtitle: 'STAGE 3 · LEVELS 4–5',
    metaphor: 'The young tree',
    art: '/assets/stages/stage-3.svg',
    blurb: 'Perspective, character, setting take shape.',
    purpose:
      'Cultivate aspects of overall voice — depth of vocabulary, variety of questioning, diversity of perspective, interpretation, and strengthening memory.',
    levels: [
      {
        n: 4,
        title: 'Sentences, Questions & Ideas',
        short: 'Sentences & Ideas',
        badge: 'planner',
        skillsListening: 11,
        skillsSpeaking: 11,
        skillsReading: 11,
        skillsWriting: 11,
      },
      {
        n: 5,
        title: 'Paragraphs, Perspective, Tense & Setting',
        short: 'Paragraphs & Tense',
        badge: 'perceiver',
        skillsListening: 9,
        skillsSpeaking: 9,
        skillsReading: 9,
        skillsWriting: 9,
      },
    ],
  },
  {
    n: 4,
    title: 'Voice, Tone, Style & Narratology',
    subtitle: 'STAGE 4 · LEVELS 6–8',
    metaphor: 'The mature tree',
    art: '/assets/stages/stage-4.svg',
    blurb: 'A literacy voice the student carries forward.',
    purpose:
      'Help students cultivate and craft individual voices for personal, academic, social, and professional development and growth.',
    levels: [
      {
        n: 6,
        title: 'Whole Texts',
        short: 'Whole-Texts',
        badge: 'narrator',
        skillsListening: 0,
        skillsSpeaking: 0,
        skillsReading: 0,
        skillsWriting: 0,
        inDevelopment: true,
      },
      {
        n: 7,
        title: 'Fiction & Non-Fiction Texts',
        short: 'Fiction & Non-Fiction',
        badge: 'appreciation',
        skillsListening: 0,
        skillsSpeaking: 0,
        skillsReading: 0,
        skillsWriting: 0,
        inDevelopment: true,
      },
      {
        n: 8,
        title: 'Voice, Genre, Style',
        short: 'Voice, Genre, Style',
        badge: 'self-expression',
        skillsListening: 0,
        skillsSpeaking: 0,
        skillsReading: 0,
        skillsWriting: 0,
        inDevelopment: true,
      },
    ],
  },
] as const;
