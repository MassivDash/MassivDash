/**
 * `npm run readme` (CLI wiring only; logic lives in lib/):
 * src/data/ + src/assets/hero.jpg -> README.md and assets/hero.svg, the GitHub profile page.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { posts } from '../src/data/posts.ts';
import { profile } from '../src/data/profile.ts';
import { projects, repoGroups } from '../src/data/projects.ts';
import { heroSvg } from './lib/hero.ts';
import { readme } from './lib/readme.ts';

const picture = await readFile('src/assets/hero.jpg', 'base64');
await mkdir('assets', { recursive: true });
await writeFile('assets/hero.svg', heroSvg(profile, `data:image/jpeg;base64,${picture}`));
await writeFile('README.md', readme({ profile, projects, repoGroups, posts }));
console.warn('README.md and assets/hero.svg written');
