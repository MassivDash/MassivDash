import type { Profile } from '../../src/data/profile.ts';

const SECONDS_PER_ROLE = 4;
/** x, y, radius: placed on the dark part of the picture, clear of the astronauts. */
const STARS = [
  [70, 60, 2],
  [160, 170, 1.5],
  [235, 45, 1.5],
  [330, 120, 2],
  [420, 40, 1.5],
  [505, 85, 2.5],
  [610, 30, 1.5],
  [700, 70, 2],
  [90, 280, 1.5],
  [820, 25, 1.5],
] as const;

export const escapeXml = (text: string): string =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/** The README header: one SVG with its picture inside, animated with CSS only (GitHub runs no JS). */
export function heroSvg({ name, roles }: Pick<Profile, 'name' | 'roles'>, picture: string): string {
  const share = 100 / roles.length;
  const fade = share * 0.08;
  const stars = STARS.map(
    ([x, y, r], i) =>
      `<circle class="star" cx="${x}" cy="${y}" r="${r}" style="animation-delay:-${i * 0.7}s"/>`,
  ).join('');
  const lines = roles
    .map(
      (role, i) =>
        `<text class="role" x="72" y="424" style="animation-delay:${i * SECONDS_PER_ROLE}s">${escapeXml(role)}</text>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" role="img" aria-label="${escapeXml(name)}">
<style>
text{font-family:'Open Sans','Segoe UI',system-ui,sans-serif;fill:#fff}
.name{font:700 46px 'Helvetica Neue',Helvetica,Arial,sans-serif}
.role{font-size:27px;opacity:0;animation:turn ${roles.length * SECONDS_PER_ROLE}s linear infinite}
.star{fill:#fff;animation:twinkle 5s ease-in-out infinite}
@keyframes turn{0%{opacity:0}${fade}%,${share - fade}%{opacity:1}${share}%,to{opacity:0}}
@keyframes twinkle{50%{opacity:.15}}
@media (prefers-reduced-motion:reduce){.role,.star{animation:none}.name+.role{opacity:1}}
</style>
<image href="${picture}" width="1200" height="500"/>
${stars}
<rect y="322" width="1200" height="128" fill="#D07600"/>
<text class="name" x="72" y="382">${escapeXml(name)}</text>
${lines}
</svg>
`;
}
