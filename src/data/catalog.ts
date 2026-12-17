/**
 * The site's project catalogue.
 *
 * Each project's URL is its exact GitHub repository name (read from `link` in projects.ts):
 * /projects/<repo-name>/. The title shown on the site is the readable `name` from
 * projects.ts, cut at " — " and without a trailing "(…)" (e.g. "Tactical Tank Game").
 *
 * Add things here, not in components:
 *   - EXTRA: one line, event, my part, lesson, videos, screenshots and photos per project.
 *     Media files live in public/media/<id>/.
 *   - UPCOMING: the 2027 builds shown first on the timeline.
 */
import { projects, isHackathonProject, getYoutubeVideoId, type Project } from "./projects";
import { PROJECT_YOUTUBE_DEMOS } from "./projectYoutubeDemos";

export const SITE_URL = "https://bhakthisalimath.github.io";

export type Media = { src: string; alt: string; caption?: string; position?: string };

type Extra = {
  /** One plain sentence: what it does. Falls back to the first sentence of shortDescription. */
  oneLine?: string;
  /** Event name, shown on the gold chip. */
  event?: string;
  award?: string;
  /** One sentence on what you personally did. Shown only when filled in. */
  myPart?: string;
  /** One concrete thing you learned. Shown only when filled in. */
  learned?: string;
  /** Tech you had to learn for this project (shown in green). */
  learnedTech?: string[];
  /** Local muted demo loop in /public. */
  video?: string;
  poster?: Media;
  shots?: Media[];
  photos?: Media[];
  linkedin?: { label: string; href: string }[];
};

const P = (id: string, file: string) => `/media/${id}/${file}`;

const EXTRA: Record<string, Extra> = {
  spayce: {
    oneLine: "Reads crowd video, counts people by zone and warns staff before an exit jams.",
    event: "FoundersHack Sydney 2026",
    video: P("spayce", "demo.mp4"),
    poster: { src: P("spayce", "poster.jpg"), alt: "Spayce marking detected heads on drone footage of a street" },
    shots: [
      { src: P("spayce", "shot1.jpg"), alt: "Spayce upload screen", caption: "Upload crowd footage, or pick a sample clip, to start a session." },
      { src: P("spayce", "shot2.jpg"), alt: "Six zones over the street, coloured by crowding", caption: "Six zones compare their head count with capacity and are marked safe, busy or crowded." },
      { src: P("spayce", "shot3.jpg"), alt: "Risk score cards and insight panels", caption: "Risk scores, alerts and suggested actions for staff." },
      { src: P("spayce", "shot4.jpg"), alt: "Trend charts of people, speed and predicted risk", caption: "Trend charts: people, speed and current versus predicted risk." },
    ],
    photos: [
      { src: P("spayce", "image1.png"), alt: "Spayce logo", caption: "The Spayce logo.", position: "contain" },
      { src: P("spayce", "image2.jpeg"), alt: "Folklore Ventures cubes at the venue" },
      { src: P("spayce", "image3.jpeg"), alt: "Folklore sign at the venue" },
    ],
  },
  "clueless-wardrobe": {
    oneLine: "Suggests an outfit from your own closet and today’s weather.",
    event: "SYNCS Hack 2025",
    poster: { src: P("clueless-wardrobe", "image1.jpeg"), alt: "Clueless wordmark", position: "contain" },
    photos: [
      { src: P("clueless-wardrobe", "image2.jpeg"), alt: "The Clueless team outdoors on campus" },
      { src: P("clueless-wardrobe", "image3.jpeg"), alt: "Presentations in a lecture theatre at the hackathon" },
      { src: P("clueless-wardrobe", "image4.jpeg"), alt: "Desserts at the hackathon" },
    ],
    linkedin: [
      { label: "Clueless at SYNCS Hack 2025", href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7391697614162812928" },
    ],
  },
  bitesavr: {
    oneLine: "Finds the cheapest grocery basket across Aldi, Coles and Woolworths.",
    event: "WiT LaunchPad",
    award: "2nd place",
    poster: { src: P("bitesavr", "image1.jpeg"), alt: "BiteSavr on a laptop at the presentations", position: "center 30%" },
    photos: [
      { src: P("bitesavr", "image2.jpeg"), alt: "Pitching BiteSavr" },
      { src: P("bitesavr", "image4.jpeg"), alt: "Winners on stage at WiT LaunchPad" },
      { src: P("bitesavr", "image3.jpeg"), alt: "The BiteSavr team" },
    ],
    linkedin: [
      { label: "BiteSavr at WiT LaunchPad (2nd place)", href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7249947272107450369" },
    ],
  },
  "bytelove-syncs": {
    oneLine: "An iOS app that matches CS students on shared quirks.",
    event: "SYNCS Hack 2024",
    learned: "Learned Swift and SwiftUI largely from scratch inside the 24-hour clock, testing every screen in the iPhone simulator.",
    learnedTech: ["Swift", "SwiftUI"],
    poster: { src: P("bytelove-syncs", "image1.jpeg"), alt: "Two Byte_Love profile screens with weirdness scores", position: "center top" },
    shots: [
      { src: P("bytelove-syncs", "image2.jpeg"), alt: "Byte_Love questionnaire screens" },
      { src: P("bytelove-syncs", "image3.jpeg"), alt: "The Byte_Love colour palette", caption: "The colour palette." },
    ],
    photos: [
      { src: P("bytelove-syncs", "image4.jpeg"), alt: "SYNCS Hack 2024 recap cover" },
      { src: P("bytelove-syncs", "image5.jpeg"), alt: "SYNCS Hack 2024 recap: registration" },
      { src: P("bytelove-syncs", "image6.jpeg"), alt: "SYNCS Hack 2024 recap: lunch" },
    ],
  },
  "holiday-planner": {
    oneLine: "A Flask booking site: browse holiday packages, fill a cart and check out.",
    video: P("holiday-planner", "demo.mp4"),
    poster: { src: P("holiday-planner", "poster.jpg"), alt: "Holiday packages page with Bondi Beach and Sydney cards" },
    shots: [
      { src: P("holiday-planner", "shot1.jpg"), alt: "Packages filtered by price", caption: "Filter packages by category, price and length." },
      { src: P("holiday-planner", "shot2.jpg"), alt: "Cart total updating", caption: "Changing nights updates the cart total." },
      { src: P("holiday-planner", "shot3.jpg"), alt: "Checkout confirmation", caption: "Demo checkout: no payment is taken." },
    ],
  },
  inkball: {
    oneLine: "Draw ink lines to steer coloured balls into matching holes before time runs out.",
    video: P("inkball", "demo.mp4"),
    poster: { src: P("inkball", "poster.jpg"), alt: "Inkball level with drawn ink lines and coloured balls" },
    shots: [
      { src: P("inkball", "shot1.jpg"), alt: "Inkball level two board", caption: "Grey holes take any colour." },
      { src: P("inkball", "shot2.jpg"), alt: "Player drawing an ink line", caption: "Click and drag to draw a line." },
      { src: P("inkball", "shot3.jpg"), alt: "Ball bouncing off a line", caption: "Balls bounce off the line and it disappears." },
    ],
  },
  "minesweeper-processing": {
    oneLine: "Minesweeper with flags, cascading reveals and an exploding board.",
    video: P("minesweeper-processing", "demo.mp4"),
    poster: { src: P("minesweeper-processing", "poster.jpg"), alt: "Minesweeper board with a cascade of revealed tiles" },
    shots: [
      { src: P("minesweeper-processing", "shot1.jpg"), alt: "Fresh Minesweeper board", caption: "Left-click reveals a tile." },
      { src: P("minesweeper-processing", "shot2.jpg"), alt: "Flag placed on a tile", caption: "Right-click flags a suspected mine." },
      { src: P("minesweeper-processing", "shot3.jpg"), alt: "Board exploding after a mine", caption: "Hit a mine and the board explodes." },
    ],
  },
};

/** Builds planned for 2027. Replace these with real names, one line each and the expected month. */
export const UPCOMING: { title: string; note: string }[] = [
  { title: "In progress", note: "Details coming soon" },
  { title: "In progress", note: "Details coming soon" },
];
export const UPCOMING_YEAR = 2027;

export type Entry = {
  id: string;
  repo: string;
  /** Readable title shown everywhere on the site. */
  name: string;
  href: string;
  year: number;
  sortKey: number;
  period: string;
  role: string;
  hackathon: boolean;
  event?: string;
  award?: string;
  oneLine: string;
  summary: string;
  built: string[];
  tech: string[];
  learnedTech: string[];
  myPart?: string;
  learned?: string;
  github: string;
  eventLink?: { label: string; href: string };
  linkedin: { label: string; href: string }[];
  video?: string;
  youtube?: string;
  youtube2?: string;
  poster?: Media;
  shots: Media[];
  photos: Media[];
  tag: string;
};

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function periodKey(period: string) {
  const years = period.match(/\d{4}/g) ?? ["0"];
  const year = Number(years[years.length - 1]);
  const months = [...period.toLowerCase().matchAll(/[a-z]{3}/g)].map((m) => MONTHS.indexOf(m[0])).filter((m) => m >= 0);
  const month = months.length ? months[months.length - 1] : 0;
  return { year, key: year * 12 + month };
}

function firstSentence(text: string) {
  const m = text.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : text).trim();
}

function repoName(p: Project) {
  const m = p.link?.match(/github\.com\/[^/]+\/([^/?#]+)/);
  return m ? m[1] : p.id;
}

function eventLink(p: Project) {
  if (!p.hackathonEventUrl) return undefined;
  const url = p.hackathonEventUrl;
  const label = url.includes("devpost.com") ? "Devpost" : url.includes("github.com") ? "Event on GitHub" : "Event page";
  return { label, href: url };
}

/** "Checkers (Draughts) — Java & Processing" → "Checkers". */
function displayName(full: string): string {
  return full.split(" — ")[0].replace(/\s*\([^)]*\)\s*$/, "").trim();
}

function build(p: Project): Entry {
  const x = EXTRA[p.id] ?? {};
  const repo = repoName(p);
  const { year, key } = periodKey(p.period);
  const yt = p.demoYoutubeUrl ?? PROJECT_YOUTUBE_DEMOS[p.id];
  const tech = p.techStack.filter((t) => !/^(hackathon|full-stack|oop|2d game|web app|turn-based)$/i.test(t));
  return {
    id: p.id,
    repo,
    name: displayName(p.name),
    href: `/projects/${repo}/`,
    year,
    sortKey: key,
    period: p.period.replace(/\s*–\s*/g, "–"),
    role: p.role,
    hackathon: isHackathonProject(p),
    event: x.event,
    award: x.award,
    oneLine: x.oneLine ?? firstSentence(p.shortDescription),
    summary: p.shortDescription,
    built: p.highlights,
    tech,
    learnedTech: x.learnedTech ?? [],
    myPart: x.myPart,
    learned: x.learned,
    github: p.link ?? `https://github.com/bhakthisalimath/${repo}`,
    eventLink: eventLink(p),
    linkedin: x.linkedin ?? [],
    video: x.video,
    youtube: yt ? getYoutubeVideoId(yt) ?? undefined : undefined,
    youtube2: p.demoYoutubeSecondaryUrl ? getYoutubeVideoId(p.demoYoutubeSecondaryUrl) ?? undefined : undefined,
    poster: x.poster,
    shots: x.shots ?? [],
    photos: x.photos ?? [],
    tag: (tech[0] ?? "code").replace(/\s*[\d.+]+$/, "").toLowerCase(),
  };
}

/** Every project, newest first; hackathons first within the same month. */
export const entries: Entry[] = projects
  .map(build)
  .sort((a, b) => b.sortKey - a.sortKey || Number(b.hackathon) - Number(a.hackathon) || a.repo.localeCompare(b.repo));

export const hackathons = entries.filter((e) => e.hackathon);

export const years: { year: number; items: Entry[] }[] = [...new Set(entries.map((e) => e.year))]
  .sort((a, b) => b - a)
  .map((year) => ({
    year,
    items: entries
      .filter((e) => e.year === year)
      .sort((a, b) => Number(b.hackathon) - Number(a.hackathon) || Number(!!b.poster) - Number(!!a.poster) || b.sortKey - a.sortKey),
  }));

export function findEntry(slug: string) {
  return entries.find((e) => e.repo === slug);
}

/** Old ids, lowercase names and other spellings that should land on a project page. */
export const aliases: Record<string, string> = Object.fromEntries(
  entries.flatMap((e) => [
    [e.id.toLowerCase(), e.repo],
    [e.repo.toLowerCase(), e.repo],
  ]),
);

export function hasDemo(e: Entry) {
  return Boolean(e.video || e.youtube);
}

export const CURRENT_YEAR = Math.max(...entries.map((e) => e.year));
