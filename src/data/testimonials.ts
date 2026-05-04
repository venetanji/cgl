export interface Testimonial {
  text: string;
  attribution: string;
  lang: 'EN' | '中' | 'FR' | 'KR';
}

/**
 * Multilingual parent testimonials — kept verbatim from cgl-crawl/content/01-homepage.md.
 * These are brand gold. Always present in language-original order, never reordered to put English first.
 */
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    lang: 'EN',
    text: '"Both of my kids took Teacher Mike\'s class when they started learning English; my son at 5 years old and my daughter at 4. They just love Teacher Mike! The class is always well-structured and given in an energetic and fun way. Teacher Mike is good at teaching kids and his teaching helped a lot in building up their confidence in reading and speaking."',
    attribution: '— Mrs. Li, parent of two students',
  },
  {
    lang: '中',
    text: '"Mike老师的课程自成体系，同时因材施教，针对性很强。我的孩子基本都在六岁左右顺利进入到独立阅读的阶段，并且热爱阅读。"',
    attribution: '— 傅女士，三个孩子的家长 (Mrs. Fu, Hong Kong)',
  },
  {
    lang: 'FR',
    text: '"L\'approche structurée, adaptée et amusante de Mike lui a donné une base solide qui a facilité une transition en douceur vers notre nouvelle vie à Londres. Merci Teacher Mike."',
    attribution: '— M. Levy, parent ayant déménagé à Londres',
  },
  {
    lang: 'KR',
    text: '"체계적이고 따뜻한 영어 문해력 수업. 아이의 영어 실력 향상에 큰 기여를 해준 Teacher Mike에게 감사하게 생각하며, 다른 부모님들에게 추천합니다."',
    attribution: '— 손 선생님, 만 7세 자녀의 학부모',
  },
] as const;

export interface StudentQuote {
  text: string;
  attribution: string;
}

/** Student-voice testimonials from cgl-crawl/content/02-why-cgl.md */
export const STUDENT_QUOTES: readonly StudentQuote[] = [
  {
    text: '"Teacher Mike has taught me so much about how to be a person."',
    attribution: '— Emma, age 5, Independent Schools Foundation',
  },
  {
    text: '"I learn more from one class a week with Teacher Mike than an entire week at school."',
    attribution: '— Leonard, age 13, Logos Academy',
  },
  {
    text: '"I love Teacher Mike\'s class. It\'s very fun!"',
    attribution: '— Anita, age 4, Beacon Hill School',
  },
  {
    text: '"Before the classes, I doubted my English. After, I felt confident in speaking and writing English."',
    attribution: '— Katie, age 12, International Christian School',
  },
] as const;
