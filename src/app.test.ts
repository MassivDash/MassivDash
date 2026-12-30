import { beforeEach, describe, expect, it } from 'vitest';
import { mountApp } from './app.ts';
import { covers } from './covers.ts';
import { posts } from './data/posts.ts';
import { profile } from './data/profile.ts';
import { projects, repoGroups } from './data/projects.ts';

describe('mountApp', () => {
  let root: HTMLElement;
  const hrefs = () => [...root.querySelectorAll('a')].map((a) => a.getAttribute('href'));

  beforeEach(() => {
    root = document.createElement('div');
    mountApp(root);
  });

  it('shows the sections in order', () => {
    expect([...root.querySelectorAll('h2')].map((el) => el.textContent)).toEqual([
      'Projects',
      'Working on now',
      'More repos',
      'From the blog',
      'Say hello',
    ]);
  });

  it('links every project, repo, post and contact', () => {
    const repos = repoGroups.flatMap((g) =>
      g.repos.map((r) => `https://github.com/MassivDash/${r.name}`),
    );
    const links = [...projects.flatMap((p) => p.links), ...posts, ...profile.contact];
    expect(hrefs()).toEqual(expect.arrayContaining([...repos, ...links.map((l) => l.href)]));
  });

  it('has a cover image for every project, and no unused covers', () => {
    expect(Object.keys(covers).sort()).toEqual(projects.map((p) => p.cover).sort());
    for (const img of root.querySelectorAll('img')) expect(img.getAttribute('src')).toBeTruthy();
  });
});
