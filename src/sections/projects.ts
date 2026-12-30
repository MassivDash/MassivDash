import type { Project } from '../data/projects.ts';
import { h } from '../lib/dom.ts';
import { linkRow, section } from './ui.ts';

const coverOf = (name: string, covers: Covers): string => {
  const src = covers[name];
  if (!src) throw new Error(`No cover: src/assets/covers/${name}.jpg`);
  return src;
};

const projectCard = ({ name, cover, pitch, links }: Project, covers: Covers): HTMLElement =>
  h(
    'article',
    { class: 'break-inside-avoid' },
    h(
      'a',
      {
        href: links[0].href,
        class: 'block focus-visible:outline-2 focus-visible:outline-offset-4',
      },
      h('img', {
        src: coverOf(cover, covers),
        alt: '',
        width: 600,
        height: 600,
        class: 'h-auto w-full shadow-image transition-transform duration-300 hover:-translate-y-1',
      }),
      h('h3', { class: 'mt-6 text-xl font-bold text-heading' }, name),
    ),
    h('p', { class: 'mt-2 mb-3 text-muted' }, pitch),
    linkRow(links),
  );

/** Cover name (as in src/data/projects.ts) to image URL. */
export type Covers = Readonly<Record<string, string>>;

export const projectsSection = (projects: readonly Project[], covers: Covers): HTMLElement =>
  section(
    'Projects',
    h(
      'div',
      { class: 'grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4' },
      ...projects.map((project) => projectCard(project, covers)),
    ),
  );
