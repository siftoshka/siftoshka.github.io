import type { IconName } from '../components/icons/paths';

/** Social & contact links. */
export interface Social {
  label: string;
  handle: string;
  url: string;
  icon: IconName;
}

export const socials: Social[] = [
  {
    label: 'GitHub',
    handle: '@siftoshka',
    url: 'https://github.com/siftoshka',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'Azad Mamiyev',
    url: 'https://www.linkedin.com/in/azadmamiyev/',
    icon: 'linkedin',
  },
  {
    label: 'Email',
    handle: 'azad.mamiyev.1998@gmail.com',
    url: 'mailto:azad.mamiyev.1998@gmail.com',
    icon: 'mail',
  },
];
