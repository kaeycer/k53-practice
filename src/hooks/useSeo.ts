import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { LESSONS } from '../data/lessons';

const BASE = 'https://k53.jozilabs.tech';

const PAGES: Record<string, [string, string]> = {
  '/': ["K53 Learner's Test Practice (Free) | JoziLabs K53", "Free K53 learner's test practice for Code B: road signs, rules of the road, vehicle controls and a 64-question mock test. For South African learner drivers."],
  '/learn': [
    'Learn K53 Road Signs, Rules and Controls | JoziLabs K53',
    'Short visual lessons on K53 road signs, road markings, rules of the road and vehicle controls.',
  ],
  '/practice': [
    'K53 Practice Questions with Explanations | JoziLabs K53',
    'Practise K53 learner\'s test questions on signs, rules and controls, with instant explanations.',
  ],
  '/mock': [
    'K53 Mock Test: 64 Questions | JoziLabs K53',
    'Take a timed 64-question K53 Code B mock test with a pass mark for each section.',
  ],
};

export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/';
    const lesson = LESSONS.find((l) => path === `/learn/${l.id}`);
    const [title, description] = lesson
      ? [`${lesson.title} | K53 Lesson`, lesson.summary]
      : (PAGES[path] ?? PAGES['/']);

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = BASE + (lesson || PAGES[path] ? path : '/');
  }, [pathname]);
}
