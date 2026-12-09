/**
 * Projects shipped professionally and personally, newest first.
 * `type` drives the coloured engagement badge; `icon` files live in
 * public/projects/ (official Google Play app icons); `description` lines
 * are taken from the official store listings.
 */
export type EngagementType = 'Full-time' | 'Contract' | 'Personal';

export interface Project {
  name: string;
  role: string;
  type: EngagementType;
  icon: string;
  storeUrl: string;
  description: string;
}

export const projects: Project[] = [
  {
    name: 'akart',
    role: 'Senior Software Engineer',
    type: 'Full-time',
    icon: '/projects/akart.png',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.asolutions.akart&hl=en',
    description:
      'akart is a completely free and digital debit card. You can get the card for free, just within the application, without going anywhere.',
  },
  {
    name: 'Azercell',
    role: 'Software Engineer',
    type: 'Full-time',
    icon: '/projects/azercell.png',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.azercell.ss.app&hl=en',
    description: 'Take full control over your number irrespective of your location.',
  },
  {
    name: 'Cookpad',
    role: 'Mobile Platform Engineer',
    type: 'Full-time',
    icon: '/projects/cookpad.png',
    storeUrl:
      'https://play.google.com/store/apps/details?id=com.mufumbo.android.recipe.search&hl=en',
    description: 'Find authentic recipes from a global community of home cooks.',
  },
  {
    name: 'Native Chats',
    role: 'Android Engineer',
    type: 'Contract',
    icon: '/projects/nativechats.png',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.native.chats&hl=en',
    description:
      'Chat with your world in 200+ languages with translation at the speed of thought.',
  },
  {
    name: 'Sangha App',
    role: 'Android Developer',
    type: 'Full-time',
    icon: '/projects/sangha.png',
    storeUrl: 'https://play.google.com/store/apps/details?id=org.adato.sangha2&hl=en',
    description: 'A new generation of the Sangha App with a beautiful design and group chats.',
  },
  {
    name: 'Habitube',
    role: 'Android Developer',
    type: 'Personal',
    icon: '/projects/habitube.png',
    storeUrl: 'https://play.google.com/store/apps/details?id=az.siftoshka.habitube&hl=en',
    description: 'Best Library for your Movies & TV Shows. Absolutely Ad-Free.',
  },
  {
    name: 'SES+',
    role: 'Android Developer',
    type: 'Full-time',
    icon: '/projects/sesplus.png',
    storeUrl: 'https://play.google.com/store/apps/details?id=az.sesplus&hl=en',
    description: 'SES+ is a jewelry with the sounds you love.',
  },
];
