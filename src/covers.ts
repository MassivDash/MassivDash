import type { Covers } from './sections/projects.ts';

const files = import.meta.glob<string>('./assets/covers/*.jpg', { eager: true, import: 'default' });

/** Every cover, by file name without the extension. The build inlines them. */
export const covers: Covers = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.replace(/^.*\/|\.jpg$/g, ''), url]),
);
