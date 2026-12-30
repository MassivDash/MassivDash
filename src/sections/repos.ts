import { github, type RepoGroup } from '../data/projects.ts';
import { h } from '../lib/dom.ts';
import { bullets, section, textLink } from './ui.ts';

const repoItem = ({ name, note }: RepoGroup['repos'][number]): HTMLElement =>
  h(
    'div',
    {},
    textLink({ label: name, href: `${github}/${name}` }),
    h('span', { class: 'block text-muted' }, note),
  );

export const reposSection = (groups: readonly RepoGroup[]): HTMLElement =>
  section(
    'More repos',
    h(
      'div',
      { class: 'grid gap-10 md:grid-cols-3' },
      ...groups.map(({ title, repos }) =>
        h(
          'div',
          {},
          h('h3', { class: 'mb-4 text-xl font-bold text-heading' }, title),
          bullets(repos.map(repoItem)),
        ),
      ),
    ),
  );
