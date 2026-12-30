import type { Link } from './profile.ts';

export interface Project {
  readonly name: string;
  /** File name in src/assets/covers/, without .jpg. */
  readonly cover: string;
  readonly pitch: string;
  /** The first link is where the cover goes. */
  readonly links: readonly [Link, ...Link[]];
}

export interface RepoGroup {
  readonly title: string;
  readonly repos: readonly { readonly name: string; readonly note: string }[];
}

export const github = 'https://github.com/MassivDash';

export const projects: readonly Project[] = [
  {
    name: 'Spaceout Privateer',
    cover: 'privateer',
    pitch:
      'Trade, take jobs and dogfight pirates across open space. A 3D space game for your phone, in alpha.',
    links: [
      { label: 'Website', href: 'https://privateer.spaceout.pl' },
      { label: 'Site code', href: `${github}/spaceout-privateer-site` },
    ],
  },
  {
    name: 'Single',
    cover: 'single',
    pitch:
      'Keep the source in many small files, ship one HTML file. A template for reports and tools built with AI agents.',
    links: [
      { label: 'Website', href: 'https://single.spaceout.pl' },
      { label: 'Code', href: `${github}/single` },
      { label: 'npm create single', href: `${github}/create-single` },
      {
        label: 'Post',
        href: 'https://spaceout.pl/single-many-small-files-in-one-html-file-out',
      },
    ],
  },
  {
    name: 'AstroX',
    cover: 'astrox',
    pitch: 'Astro and Actix in one Rust-first template for full stack web apps.',
    links: [
      { label: 'Website', href: 'https://astrox.spaceout.pl' },
      { label: 'Code', href: `${github}/AstroX` },
    ],
  },
  {
    name: 'AI Tools',
    cover: 'ai-tools',
    pitch: 'A Rust web UI for local AI: llama.cpp servers, vector databases and your own agent.',
    links: [
      { label: 'Code', href: `${github}/ai_tools` },
      {
        label: 'Post',
        href: 'https://spaceout.pl/the-sovereign-workstation-agent-building-a-native-ai-platform-with-llama-cpp-rust-and-linux',
      },
    ],
  },
  {
    name: 'S3 Manager',
    cover: 's3-manager',
    pitch: 'Browse and manage AWS S3 buckets, with image galleries. For desktop and Android.',
    links: [
      { label: 'Website', href: 'https://s3manager.spaceout.pl' },
      { label: 'Code', href: `${github}/S3_Manager` },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.spaceghost.s3manager',
      },
    ],
  },
  {
    name: 'Flipper Time Tracker',
    cover: 'flipper-tracker',
    pitch: 'Track several tasks at once on a Flipper Zero and take the hours home as CSV.',
    links: [
      { label: 'Code', href: `${github}/flipper-tracker` },
      { label: 'Post', href: 'https://spaceout.pl/flipper-time-tracker' },
    ],
  },
  {
    name: 'Flipper Postman',
    cover: 'flipper-postman',
    pitch: 'Turns the Flipper Zero WiFi dev board into a pocket Postman: HTTP calls and streams.',
    links: [
      { label: 'Board firmware', href: `${github}/flipper-postman-esp32s2` },
      { label: 'Flipper app', href: `${github}/flipper-postman` },
      { label: 'Post', href: 'https://spaceout.pl/flipper-postman-esp32s2' },
    ],
  },
  {
    name: 'Scrum Poker',
    cover: 'scrumpoker',
    pitch: 'Real-time task estimation for agile teams, built on AstroX.',
    links: [
      { label: 'Try it', href: 'https://scrumpoker.spaceout.pl' },
      { label: 'Code', href: `${github}/scrumpoker` },
      { label: 'Post', href: 'https://spaceout.pl/mastering-agile-estimation' },
    ],
  },
];

export const repoGroups: readonly RepoGroup[] = [
  {
    title: 'Rust',
    repos: [
      { name: 'cargo-imagermachine', note: 'optimize, resize and convert images in bulk' },
      { name: 'cargo-from-template', note: 'create files and folders from your own templates' },
      { name: 'rs-live-cam', note: 'turn your webcam into a live stream, with Actix and OpenCV' },
      { name: 'spaceout_bevy', note: '2D space game on the Bevy engine' },
    ],
  },
  {
    title: 'Web',
    repos: [
      {
        name: 'typescript-react-express-esbuild',
        note: 'Express, React, TypeScript and Tailwind starter',
      },
      { name: 'gatsby-spaceout-theme', note: 'the theme behind spaceout.pl' },
      { name: 'gatsby-source-woocommerce', note: 'WooCommerce data for Gatsby' },
      { name: 'svelte-solar-system', note: 'the solar system in Svelte and CSS' },
      { name: 'Svelte-Chess-Timer', note: 'chess clock for two players' },
    ],
  },
  {
    title: 'Tools',
    repos: [
      { name: 'SharpMachine', note: 'batch image optimization from the command line' },
      { name: 'ProjectAnalyzer', note: "measure a project's structure and complexity" },
      { name: 'ado-npmrc-ts-action', note: 'GitHub Action for Azure DevOps npm feeds' },
      { name: 'chart2img', note: 'Azure Function that turns URL params into chart images' },
      { name: 'staticRace', note: 'Actix, Express, nginx and Restify race to serve static files' },
    ],
  },
];
