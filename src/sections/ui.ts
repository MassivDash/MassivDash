import type { Link } from '../data/profile.ts';
import { h } from '../lib/dom.ts';

export const textLink = ({ label, href }: Link): HTMLElement =>
  h(
    'a',
    {
      href,
      class:
        'font-semibold text-heading underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2',
    },
    label,
  );

export const linkRow = (links: readonly Link[]): HTMLElement =>
  h('p', { class: 'flex flex-wrap gap-x-5 gap-y-2' }, ...links.map(textLink));

export const section = (title: string, ...children: Node[]): HTMLElement =>
  h(
    'section',
    { class: 'mt-16 border-t border-line pt-10' },
    h('h2', { class: 'mb-8 font-display text-2xl font-bold text-heading sm:text-[32px]' }, title),
    ...children,
  );

export const bullets = (items: readonly (Node | string)[]): HTMLElement =>
  h('ul', { class: 'grid gap-3' }, ...items.map((item) => h('li', {}, item)));
