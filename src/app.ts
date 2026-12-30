import { covers } from './covers.ts';
import { posts } from './data/posts.ts';
import { profile } from './data/profile.ts';
import { projects, repoGroups } from './data/projects.ts';
import { h } from './lib/dom.ts';
import { projectsSection } from './sections/projects.ts';
import { reposSection } from './sections/repos.ts';
import { bullets, linkRow, section, textLink } from './sections/ui.ts';

/** Composes the sections; holds no logic of its own. */
export function mountApp(root: HTMLElement): void {
  root.replaceChildren(
    h(
      'div',
      { class: 'mt-12 grid max-w-3xl gap-5 text-lg leading-relaxed' },
      ...profile.intro.map((paragraph) => h('p', {}, paragraph)),
    ),
    projectsSection(projects, covers),
    section('Working on now', bullets(profile.now)),
    reposSection(repoGroups),
    section('From the blog', bullets(posts.map(textLink))),
    section('Say hello', linkRow(profile.contact)),
  );
}
