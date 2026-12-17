/**
 * Share-preview images, written at build time as /og/<repo-name>.png (1200×630)
 * plus /og/site.png for the homepage. LinkedIn, Slack and iMessage read these.
 */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { entries, findEntry, type Entry } from "@/data/catalog";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...entries.map((e) => ({ file: `${e.repo}.png` })), { file: "site.png" }];
}

async function dataUrl(src?: string) {
  if (!src || !/\.(jpe?g|png)$/i.test(src)) return null;
  try {
    const buf = await readFile(path.join(process.cwd(), "public", src));
    return `data:image/${src.endsWith(".png") ? "png" : "jpeg"};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

function eventOf(e: Entry) {
  return [e.event, e.award].filter(Boolean).join(" · ");
}

async function card(title: string, chip: string, line: string, imgSrc: string | undefined, gold: boolean) {
  const img = await dataUrl(imgSrc);
  const size = title.length > 24 ? 52 : title.length > 14 ? 66 : 84;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0d0f12", color: "#eceae4", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: img ? 640 : 1200, padding: "64px 56px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 26, padding: "10px 16px", borderRadius: 10, background: gold ? "#ffb23e" : "#22262d", color: gold ? "#0d0f12" : "#c9c6be" }}>{chip}</div>
            <div style={{ display: "flex", fontSize: size, lineHeight: 1.02, letterSpacing: -2, wordBreak: "break-all" }}>{title}</div>
            <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: "#c9c6be" }}>{line}</div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#9a978f" }}>Bhakthi Salimath · bhakthisalimath.github.io</div>
        </div>
        {img && (
          <div style={{ display: "flex", width: 560, height: 630, borderLeft: `6px solid ${gold ? "#ffb23e" : "#aab1bb"}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt="" width={560} height={630} style={{ width: 560, height: 630, objectFit: "cover" }} />
          </div>
        )}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const repo = file.replace(/\.png$/, "");
  if (repo === "site") {
    const lead = findEntry("Spayce");
    return card("Bhakthi Salimath", "Software engineer · Sydney", "Computer vision, full-stack web and iOS apps, often built at hackathons.", lead?.poster?.src, true);
  }
  const e = findEntry(repo)!;
  const poster = e.poster && e.poster.position !== "contain" ? e.poster.src : undefined;
  return card(e.name, eventOf(e) || e.period, e.oneLine, poster, e.hackathon);
}
