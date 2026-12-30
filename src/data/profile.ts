export interface Link {
  readonly label: string;
  readonly href: string;
}

export interface Profile {
  readonly name: string;
  /** Lines that take turns in the header's title bar. */
  readonly roles: readonly string[];
  readonly intro: readonly string[];
  readonly now: readonly string[];
  readonly contact: readonly Link[];
}

export const profile: Profile = {
  name: 'Luke Celitan',
  roles: [
    'Engineering manager and architect',
    'Full stack developer since 2004',
    'Building AI tools in Rust',
    'One dev, one space game',
  ],
  intro: [
    "I'm Luke: engineering manager, architect and full stack developer. I built my first websites in high school in 2004 and have been working on UX, UI and code ever since, from React, React Native and Node.js to AWS, Azure and plain old servers.",
    "These days it's mostly Rust, local AI and a space game. Everything I make under the spaceout name ends up here or on spaceout.pl.",
    'Off the clock: Star Wars, Marvel and DC comics, funk and 80s music, museums and galleries. I also design and build pro bono for activists and NGOs.',
  ],
  now: [
    'Spaceout Privateer, a 3D space trading and dogfighting game for your phone',
    'AI agents and MCP servers, some with LangChain, some written from scratch in Rust',
    'Rust, 4+ years in and still learning 🦀',
  ],
  contact: [
    { label: 'spaceout.pl', href: 'https://spaceout.pl' },
    { label: 'luke@spaceout.pl', href: 'mailto:luke@spaceout.pl' },
    { label: 'Hugging Face', href: 'https://huggingface.co/MassivDash' },
    { label: 'Bluesky', href: 'https://bsky.app/profile/lukecelitan.bsky.social' },
    { label: 'X / Twitter', href: 'https://x.com/spaceoutpl' },
  ],
};
