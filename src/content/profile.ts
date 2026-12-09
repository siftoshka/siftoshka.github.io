/**
 * Single source of truth for personal information.
 * Edit this file to update the hero card, SEO metadata and JSON-LD.
 */
export interface Profile {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  currentCompany: string;
  email: string;
  avatar: string;
  cv: string;
  site: string;
}

export const profile: Profile = {
  name: 'Azad Mamiyev',
  handle: 'siftoshka',
  role: 'Senior Software Engineer · Android',
  tagline: 'Eat, Sleep, Code, Repeat',
  bio: 'Android developer with 5 years of experience designing, developing, and maintaining apps across product companies, startups, and consulting agencies. I ship features with A/B testing, build Bitrise pipelines, write tests, and enjoy refactoring and optimizing existing code.',
  location: 'Baku, Azerbaijan',
  currentCompany: 'Azercell',
  email: 'azad.mamiyev.1998@gmail.com',
  avatar: '/avatar.png',
  cv: '/CV.pdf',
  site: 'https://siftoshka.github.io',
};
