import type { ImageMetadata } from 'astro';
import gallery from '../assets/gallery.png';
import galleryPhone from '../assets/gallery-phone.png';
import hireos from '../assets/hireos.png';
import hireosCandidates from '../assets/hireos-candidates.png';
import hireosWorkflows from '../assets/hireos-workflows.png';
import horizon from '../assets/horizon.png';
import horizonPhone from '../assets/horizon-phone.png';
import solar from '../assets/solar.png';
import solarSquare from '../assets/solar-square.png';
import solarSaturn from '../assets/solar-saturn.png';
import solarEuropa from '../assets/solar-europa.png';
import game from '../assets/game.png';
import gameSquare from '../assets/game-square.png';
import gameCastle from '../assets/game-castle.png';
import gameWorkshop from '../assets/game-workshop.png';
import markGallery from '../assets/mark-gallery.png';
import markHireos from '../assets/mark-hireos.png';
import markHorizon from '../assets/mark-horizon.png';
import markSolar from '../assets/mark-solar.png';
import markGame from '../assets/mark-game.png';

export interface Picture {
  src: ImageMetadata;
  alt: string;
  /** What the picture really is. Every picture on a project page says so. */
  caption: string;
  phone?: boolean;
}
export interface Project {
  slug: string;
  name: string;
  line: string;
  status: string;
  /** Shown beside the name on the home page. */
  cardNote?: string;
  years: string;
  summary: string;
  stack: string[];
  /** Null until there is a public version. Nothing is linked that cannot be opened. */
  live: string | null;
  liveLabel?: string;
  code: string | null;
  mark: ImageMetadata;
  square?: ImageMetadata;
  hero: Picture;
  how: string[];
  limits: string[];
  more: Picture[];
}

/** In the order they appear on the site. */
export const projects: Project[] = [
  {
    slug: 'ai-image-gallery',
    name: 'AI Image Gallery',
    line: 'A photo library that writes its own captions',
    status: 'Live',
    cardNote: 'Live, sample pictures shown',
    years: '2025 – now',
    summary: 'Add your photographs and a captioning model describes each one in a sentence, then picks out tags and main colours. After that you search by words instead of folders.',
    stack: ['React', 'Python', 'FastAPI', 'Supabase', 'BLIP'],
    live: 'https://ai-image-gallery-sable.vercel.app',
    code: 'https://github.com/Upaks/AI-Image-Gallery',
    mark: markGallery,
    hero: { src: gallery, alt: 'A wall of pictures on black. One is open at the side with a written description, five tags and three main colours.', caption: 'Sample pictures and captions, from the project’s own landing page.' },
    how: [
      'Uploading never waits for the model. The photograph is saved first, and its caption, tags and colours fill in when they are ready.',
      'The captioning model runs on the project’s own server, on an ordinary processor. One copy is loaded at start and shared by every request.',
      'Photographs are private. The app asks for a link that expires each time it shows one.',
      'When the analysis fails, the photograph says so and offers a retry. Nothing is invented to fill the gap.',
    ],
    limits: [
      'Tags are words taken from the caption, and similar images are found by shared tags and colours. It does not understand a picture beyond that.',
    ],
    more: [{ src: galleryPhone, alt: 'The same wall of pictures in two columns on a phone, under a search box and a row of colours.', caption: 'The same page on a phone. Sample pictures.', phone: true }],
  },
  {
    slug: 'hireos',
    name: 'HireOS',
    line: 'One record for every hire, from request to offer',
    status: 'Live',
    cardNote: 'Live, sample data shown',
    years: '2025 – 26',
    summary: 'A hiring desk for small and mid-sized teams. A request becomes a job posting, applicants arrive through a form, the team interviews them, and an approved offer is accepted online.',
    stack: ['React', 'TypeScript', 'Node', 'Express', 'PostgreSQL'],
    live: 'https://app.jospakaventures.org',
    code: 'https://github.com/Upaks/talent-desk-ops',
    mark: markHireos,
    hero: { src: hireos, alt: 'The HireOS dashboard: open jobs, a hiring pipeline from applied to hired, and a list of people waiting for a decision.', caption: 'The real interface with sample data. The people, companies and numbers are invented.' },
    how: [
      'Twelve candidate stages and six roles share one record. What each person can see and change follows their role.',
      'Workflows react to what happens: a new stage or a finished interview can send an email, post to Slack, wait, or stop if a condition is not met. Every run is recorded, including the failed ones.',
      'Queued email is retried with growing delays. If a message may already have gone out, it is not sent again.',
      'Saved keys for other services are encrypted and tied to their workspace. Copied into another one, they will not decrypt.',
    ],
    limits: ['It is a side project: a working application, without the support or guarantees of a commercial service.'],
    more: [
      { src: hireosWorkflows, alt: 'A list of four workflows. One is marked as failed on its last run.', caption: 'Workflows, with a failed run left in view. Sample data.' },
      { src: hireosCandidates, alt: 'A table of candidates with their job, stage, match and application date.', caption: 'Candidates still being screened. Sample data.' },
    ],
  },
  {
    slug: 'horizon',
    name: 'Horizon',
    line: 'A vehicle dash you can read in a glance',
    status: 'Live',
    years: '2026',
    summary: 'Your speed, the limit and the way ahead, on the phone you already carry. Go over the limit and the whole screen warms.',
    stack: ['JavaScript', 'MapLibre', 'OpenStreetMap'],
    live: 'https://horizon-1ea7.onrender.com',
    code: 'https://github.com/Upaks/Horizon',
    mark: markHorizon,
    hero: { src: horizon, alt: 'The lower half of a phone. A large orange 72 kilometres per hour, with the words: Ease off, limit 60.', caption: 'Captured from the app on a simulated ride. The street map had not loaded.' },
    how: [
      'One very large number, large buttons and spoken directions, because the person reading it is moving.',
      'Maps you save on purpose are kept apart from maps you only looked at, so clearing space never removes a saved route.',
      'Music follows your speed, fading between slow, medium and fast songs stored on the phone.',
      'There is no account and no server of its own. Rides, songs and saved maps stay in the browser.',
    ],
    limits: [
      'It is made for Android phones. iPhone has not been tested.',
      'Speed limits come from OpenStreetMap, so some roads have none recorded. The app shows a dash there.',
    ],
    more: [{ src: horizonPhone, alt: 'The full Horizon screen: the time, a 60 speed limit sign, a position arrow, 72 kilometres per hour and a music bar.', caption: 'The whole screen on the same simulated ride.', phone: true }],
  },
  {
    slug: 'solar-system',
    name: 'Solar System',
    line: 'Every planet where it is today',
    status: 'Live',
    years: '2026',
    summary: 'Fly to a planet, cut it open, then pull back until the Sun is one star among its neighbours.',
    stack: ['JavaScript', 'three.js', 'GLSL'],
    live: 'https://solar-system-ybld.onrender.com',
    code: null,
    mark: markSolar,
    square: solarSquare,
    hero: { src: solar, alt: 'The Sun with the planets and the asteroid belt around it, each planet labelled on its orbit.', caption: 'Captured from the app, showing 23 December 2026. Positions are real. Sizes and distances are squeezed to fit.' },
    how: [
      'Orbits, tilts and positions come from real data, along with about 9,000 stars and all 88 constellations.',
      'Every planet can be cut open, and three narrated tours run with captions.',
      'It says what is real, what is squeezed and what is invented.',
    ],
    limits: ['A few surfaces that nobody has mapped are made up, and marked as such.'],
    more: [
      { src: solarEuropa, alt: 'Jupiter’s moon Europa cut open to show ice, ocean, rock and an iron core.', caption: 'Captured from the app. Inside Europa, on the hidden oceans tour.' },
      { src: solarSaturn, alt: 'Saturn and its rings beside a panel of facts about it.', caption: 'Captured from the app. Saturn, with its facts beside it.' },
    ],
  },
  {
    slug: 'game-world',
    name: 'Game World',
    line: 'A place to walk through, still being built',
    status: 'In development',
    years: '2026 – now',
    summary: 'This is not a finished game. It is a 3D world in the browser with a lake, a castle, a village, farms and a snowy workshop, and two chapters of a story so far.',
    stack: ['TypeScript', 'three.js', 'Vite'],
    live: null,
    code: null,
    mark: markGame,
    square: gameSquare,
    hero: { src: game, alt: 'A wooden dock on a lake at sunset, with a castle on the far shore.', caption: 'In development. Captured from the running game on 1 January 2027.' },
    how: [
      'What you see and what stops you are read from the same lists, so walls and collisions cannot drift apart.',
      'The puzzles are checked by tests. One tries all 1,728 positions of a mirror puzzle and confirms that only one works.',
      'Land hidden behind a mountain is not drawn, which keeps the western road smooth on a modest laptop.',
    ],
    limits: [
      'The story stops after its second chapter.',
      'The opening screen is still a testing menu.',
      'There is no public version to play.',
    ],
    more: [
      { src: gameCastle, alt: 'A dark path under orange autumn leaves, with a castle on a distant hill.', caption: 'In development. The path towards the castle.' },
      { src: gameWorkshop, alt: 'A brick workshop in a snowy hollow.', caption: 'In development. The workshop in the snow.' },
    ],
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
