/** Technical skills grouped by category. */
export interface SkillGroup {
  label: string;
  skills: string[];
}

export const stack: SkillGroup[] = [
  { label: 'Languages', skills: ['Kotlin', 'Java', 'Swift'] },
  { label: 'UI', skills: ['Jetpack Compose', 'Compose Multiplatform', 'Figma'] },
  { label: 'Architecture', skills: ['MVVM', 'MVI', 'Modularisation'] },
  { label: 'Platform', skills: ['Coroutines', 'Networking', 'Gradle'] },
  { label: 'Quality', skills: ['Unit & UI Testing', 'CI · Bitrise', 'A/B Testing'] },
];

/** Spoken languages. */
export interface SpokenLanguage {
  name: string;
  level: 'Native' | 'Fluent' | 'Limited' | 'Basic';
}

export const languages: SpokenLanguage[] = [
  { name: 'English', level: 'Fluent' },
  { name: 'Azerbaijani', level: 'Native' },
  { name: 'Russian', level: 'Native' },
  { name: 'Turkish', level: 'Limited' },
  { name: 'Czech', level: 'Basic' },
];
