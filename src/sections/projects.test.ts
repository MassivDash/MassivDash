import { describe, expect, it } from 'vitest';
import { projectsSection } from './projects.ts';

const project = {
  name: 'Demo',
  cover: 'demo',
  pitch: 'A demo.',
  links: [{ label: 'Site', href: 'https://example.com' }],
} as const;

describe('projectsSection', () => {
  it('shows the cover, linked to the first link', () => {
    const el = projectsSection([project], { demo: 'data:demo' });
    expect(el.querySelector('a[href="https://example.com"] img')?.getAttribute('src')).toBe(
      'data:demo',
    );
  });

  it('fails loudly when a cover is missing', () => {
    expect(() => projectsSection([project], {})).toThrow('No cover: src/assets/covers/demo.jpg');
  });
});
