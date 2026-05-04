export type BadgeSlug =
  | 'participator'
  | 'performer'
  | 'practicer'
  | 'planner'
  | 'perceiver'
  | 'narrator'
  | 'appreciation'
  | 'self-expression';

export interface Badge {
  slug: BadgeSlug;
  level: number;
  glyph: string;
  label: string;
  /** Apply CSS filter to invert glyph to white when ground is dark */
  invertGlyph: boolean;
  blurb: string;
  inDevelopment?: boolean;
}

export const BADGES: readonly Badge[] = [
  {
    slug: 'participator',
    level: 1,
    glyph: '/assets/badges/participator.svg',
    label: 'Participator',
    invertGlyph: false,
    blurb:
      'Students learn one duty in class: follow the teacher. Speaking up, asking questions, being polite, making choices.',
  },
  {
    slug: 'performer',
    level: 2,
    glyph: '/assets/badges/performer.svg',
    label: 'Performer',
    invertGlyph: false,
    blurb: 'Imitative, performative language: sound performance, accurate repetition, aural/oral self-correction.',
  },
  {
    slug: 'practicer',
    level: 3,
    glyph: '/assets/badges/practicer.svg',
    label: 'Practicer',
    invertGlyph: false,
    blurb:
      'Dynamic practice through mistake-making, understanding limitations, perseverance, improving question-asking.',
  },
  {
    slug: 'planner',
    level: 4,
    glyph: '/assets/badges/planner.svg',
    label: 'Planner',
    invertGlyph: false,
    blurb:
      'Expressing a single idea in more than one sentence form. Thinking before writing.',
  },
  {
    slug: 'perceiver',
    level: 5,
    glyph: '/assets/badges/perceiver.svg',
    label: 'Perceiver',
    invertGlyph: false,
    blurb:
      'Writing in one of four basic narrative voices. Constructing paragraphs around perspective, characters, settings, time and space.',
  },
  {
    slug: 'narrator',
    level: 6,
    glyph: '/assets/badges/narrator.svg',
    label: 'Narrator',
    invertGlyph: true,
    blurb: 'Voice across whole texts — fiction and non-fiction structures.',
    inDevelopment: true,
  },
  {
    slug: 'appreciation',
    level: 7,
    glyph: '/assets/badges/appreciation.svg',
    label: 'Appreciation',
    invertGlyph: false,
    blurb: 'Reading widely and well — fiction and non-fiction together.',
    inDevelopment: true,
  },
  {
    slug: 'self-expression',
    level: 8,
    glyph: '/assets/badges/self-expression.svg',
    label: 'Self-Expression',
    invertGlyph: true,
    blurb:
      'A self-sustaining literacy voice — for personal, academic, social, and professional development.',
    inDevelopment: true,
  },
] as const;

export const getBadge = (slug: BadgeSlug): Badge =>
  BADGES.find((b) => b.slug === slug) as Badge;

export const getBadgeForLevel = (level: number): Badge | undefined =>
  BADGES.find((b) => b.level === level);
