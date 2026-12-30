import { describe, expect, it } from 'vitest';
import { heroSvg } from './hero.ts';

const svg = heroSvg({ name: 'A & B', roles: ['One <1>', 'Two'] }, 'data:image/jpeg;base64,xyz');
const parsed = () => new DOMParser().parseFromString(svg, 'image/svg+xml');

describe('heroSvg', () => {
  it('embeds the picture, because GitHub blocks external files in an SVG', () => {
    expect(svg).toContain('href="data:image/jpeg;base64,xyz"');
    expect(svg).not.toMatch(/(href|src)="https?:/);
  });

  it('escapes the name and roles', () => {
    expect(svg).toContain('A &amp; B');
    expect(svg).toContain('One &lt;1&gt;');
  });

  it('starts each role in its own turn of one shared cycle', () => {
    const delays = [...parsed().querySelectorAll('.role')].map((r) => r.getAttribute('style'));
    expect(delays).toEqual(['animation-delay:0s', 'animation-delay:4s']);
    expect(svg).toContain('animation:turn 8s');
  });

  it('shows a role for its share of the cycle only', () => {
    expect(svg).toContain('@keyframes turn{0%{opacity:0}4%,46%{opacity:1}50%,to{opacity:0}}');
  });

  it('stands still for people who prefer reduced motion', () => {
    expect(svg).toContain('@media (prefers-reduced-motion:reduce)');
  });
});
