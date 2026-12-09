/**
 * Professional experience, newest first.
 * `end: null` means the role is current.
 */
export interface Experience {
  company: string;
  role: string;
  url: string;
  start: string;
  end: string | null;
  location: string;
  highlights: string[];
}

export const experience: Experience[] = [
  {
    company: 'Azercell',
    role: 'Senior Software Engineer',
    url: 'https://www.azercell.com/en/',
    start: 'Sep 2023',
    end: null,
    location: 'Baku, Azerbaijan',
    highlights: [
      'Managed the smooth migration of users to the newly separated application.',
      'Developing and integrating payment features.',
    ],
  },
  {
    company: 'Cookpad',
    role: 'Mobile Platform Developer',
    url: 'https://www.cookpadteam.com/',
    start: 'Aug 2022',
    end: 'Jul 2023',
    location: 'Bristol, United Kingdom',
    highlights: [
      'Migrated onboarding flows from XML Views to Jetpack Compose.',
      'Built, edited, and optimized Bitrise CI pipelines.',
      'Covered features with unit, integration, and E2E tests.',
      'Assisted iOS engineers with generated paths using CreateAPI.',
      'Enhanced the media player, significantly improving user experience.',
      'Managed releases and monitored Crashlytics for real-time crash reporting.',
    ],
  },
  {
    company: 'ByAllMeans',
    role: 'Android Developer',
    url: 'https://www.byallmeans.website/',
    start: 'Aug 2020',
    end: 'Jul 2022',
    location: 'Prague, Czech Republic',
    highlights: [
      'Developed chat-related features with reactions.',
      'Implemented Google Play Billing Library.',
      'Collaborated with product management, design & QA teams.',
      'Maintained the project with continuous UX improvements.',
    ],
  },
];
