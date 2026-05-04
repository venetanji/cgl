export interface CalendarTerm {
  name: string;
  season: string;
  rows: { month: string; activity: string }[];
}

/** Academic calendar from cgl-crawl/content/01-homepage.md */
export const ACADEMIC_CALENDAR: readonly CalendarTerm[] = [
  {
    name: 'Term 1',
    season: 'Winter',
    rows: [
      { month: 'September', activity: 'Term & classes begin' },
      {
        month: 'October',
        activity: 'Classes continue. Initial Literacy Assessment Reports for new students',
      },
      { month: 'November', activity: 'Classes continue' },
      { month: 'December', activity: 'Classes continue' },
      {
        month: 'January',
        activity: 'Classes continue. Scheduling for Spring Term begins. Term 1 ends',
      },
    ],
  },
  {
    name: 'Term 2',
    season: 'Spring',
    rows: [
      {
        month: 'February',
        activity:
          'Term & classes begin. Mid-year reports for Winter students. Initial reports for new students',
      },
      { month: 'March', activity: 'Classes continue' },
      { month: 'April', activity: 'Classes continue' },
      { month: 'May', activity: 'Classes continue' },
      {
        month: 'June',
        activity:
          'Classes continue. Scheduling for Summer Term begins. End-of-term reports. Term 2 ends',
      },
    ],
  },
  {
    name: 'Term 3',
    season: 'Summer',
    rows: [
      { month: 'July', activity: 'Term & classes begin' },
      {
        month: 'August',
        activity:
          'Classes continue. Scheduling for Winter Term begins. Initial reports for new students. Term 3 ends',
      },
    ],
  },
] as const;
