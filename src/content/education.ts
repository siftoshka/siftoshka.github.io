/** Education, newest first. */
export interface Education {
  school: string;
  degree: string;
  url: string;
  start: string;
  end: string;
  location: string;
}

export const education: Education[] = [
  {
    school: 'Czech Technical University in Prague',
    degree: 'MSc, Web & Software Engineering',
    url: 'https://www.cvut.cz/en',
    start: 'Sep 2019',
    end: 'Sep 2021',
    location: 'Prague, Czech Republic',
  },
  {
    school: 'Azerbaijan State Oil and Industry University',
    degree: 'BSc, Computer Science',
    url: 'http://asoiu.edu.az/en',
    start: 'Sep 2015',
    end: 'Jun 2019',
    location: 'Baku, Azerbaijan',
  },
];
