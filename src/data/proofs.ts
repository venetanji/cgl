export interface Proof {
  num: string;
  label: string;
  tone?: 'orange' | 'green' | 'teal' | 'ink';
}

/**
 * The canonical proof points used across hero, booking page, and marketing.
 * Order is meaningful — orange / green / teal cycle echoes the wordmark.
 */
export const PROOFS: readonly Proof[] = [
  { num: '2012', label: 'Founded', tone: 'orange' },
  { num: '208', label: 'Mapped skills', tone: 'green' },
  { num: '4', label: 'Stages', tone: 'teal' },
  { num: '8', label: 'Literacy levels', tone: 'ink' },
  { num: '2 → adult', label: 'Ages taught', tone: 'ink' },
] as const;

export const PROOFS_COMPACT: readonly Proof[] = [
  { num: '2012', label: 'Founded', tone: 'orange' },
  { num: '208', label: 'Skills mapped', tone: 'green' },
  { num: '4', label: 'Languages of testimony', tone: 'teal' },
] as const;
