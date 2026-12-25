import type { CSSProperties, ReactNode } from "react";

import type { FigureId } from "@/types/content";
import { cn } from "@/lib/utils";

import { DrawOnView } from "./draw-on-view";
import s from "./project-figure.module.css";

const wait = (ms: number) => ({ "--wait": `${ms}ms` }) as CSSProperties;
const shift = (dx: number, dy: number) =>
  ({ "--dx": `${dx}px`, "--dy": `${dy}px` }) as CSSProperties;

interface StrokeProps {
  d: string;
  at?: number;
  className?: string;
}

/** A path that draws itself, `at` ms after the figure comes into view. */
function Stroke({ d, at = 0, className }: StrokeProps) {
  return <path d={d} pathLength={1} className={cn(s.draw, className)} style={wait(at)} />;
}

/** The same statute in two languages, with one clause matched across both. */
function Statute() {
  const top = 78;
  const gap = 17;
  const mongolian = [96, 88, 100, 72, 96, 84, 58];
  const english = [90, 100, 80, 96, 68, 98, 74];

  return (
    <>
      <text x={40} y={52} className={cn(s.label, s.appear)} lang="mn">
        Хууль
      </text>
      <text x={180} y={52} className={cn(s.label, s.appear)}>
        Law
      </text>
      {mongolian.map((length, i) => (
        <Stroke key={i} at={i * 70} className={s.faint} d={`M40 ${top + i * gap}h${length}`} />
      ))}
      {english.map((length, i) => (
        <Stroke key={i} at={120 + i * 70} className={s.faint} d={`M180 ${top + i * gap}h${length}`} />
      ))}
      <g className={s.move} style={shift(0, gap * 3)}>
        <Stroke at={700} className={s.accent} d={`M32 ${top + gap - 8.5}h112v${gap}h-112z`} />
        <Stroke at={1000} className={s.accent} d={`M144 ${top + gap}h28`} />
        <Stroke at={1200} className={s.accent} d={`M172 ${top + gap - 8.5}h112v${gap}h-112z`} />
      </g>
    </>
  );
}

/** A price line, with the signal sitting where it turns. */
function Signal() {
  return (
    <>
      {[70, 110, 150, 190].map((y, i) => (
        <Stroke key={y} at={i * 60} className={s.faint} d={`M36 ${y}H284`} />
      ))}
      <Stroke
        at={250}
        d="M36 104L58 92L78 112L100 98L122 138L142 128L168 172L232 108L250 118L284 62"
      />
      {/* The two stops share a straight run of the line, so the marker rides it. */}
      <g className={s.move} style={shift(64, -64)}>
        <circle cx={168} cy={172} r={6} className={cn(s.accent, s.solid, s.appear)} style={wait(950)} />
        <circle cx={168} cy={172} r={13} className={cn(s.accent, s.appear)} style={wait(1100)} />
      </g>
    </>
  );
}

/** A selected line of code, routed to one of three agents. */
function Router() {
  const code = [
    [48, 44], [60, 62], [60, 78], [72, 48], [72, 60], [60, 36], [48, 18],
  ] as const;
  const agents = [70, 120, 170];
  const route = (y: number) => `M164 120H188C216 120 212 ${y} 244 ${y}`;

  return (
    <>
      <Stroke d="M32 48H164V192H32Z" />
      <Stroke at={150} d="M32 66H164" />
      {code.map(([x, length], i) => (
        <Stroke key={i} at={250 + i * 70} className={s.faint} d={`M${x} ${84 + i * 15}h${length}`} />
      ))}
      {agents.map((y, i) => (
        <g key={y}>
          <Stroke at={500 + i * 80} className={s.faint} d={route(y)} />
          <circle cx={258} cy={y} r={14} className={cn(s.solid, s.appear)} style={wait(700 + i * 80)} />
        </g>
      ))}
      <g className={s.swapOut}>
        <Stroke at={1000} className={s.accent} d={route(70)} />
        <circle cx={258} cy={70} r={5} className={cn(s.accent, s.appear)} style={wait(1500)} />
      </g>
      <g className={s.swapIn}>
        <path className={s.accent} d={route(170)} />
        <circle cx={258} cy={170} r={5} className={s.accent} />
      </g>
    </>
  );
}

/** Isometric blocks; the accent one is being rewritten and lifts away. */
function Blocks() {
  const w = 38;
  const h = 22;
  const tall = 42;
  const cube = (x: number, y: number) => ({
    outline: `M${x} ${y - h}L${x + w} ${y}V${y + tall}L${x} ${y + h + tall}L${x - w} ${y + tall}V${y}Z`,
    edges: `M${x - w} ${y}L${x} ${y + h}L${x + w} ${y}M${x} ${y + h}V${y + h + tall}`,
  });
  // Back to front, so each block covers the ones behind it.
  const blocks = [
    { x: 160, y: 104, dx: 0, dy: -4 },
    { x: 122, y: 126, dx: -14, dy: 4 },
    { x: 198, y: 126, dx: 14, dy: 4 },
    { x: 160, y: 148, dx: 0, dy: 12 },
    { x: 160, y: 62, dx: 0, dy: -22, accent: true },
  ];

  return blocks.map(({ x, y, dx, dy, accent }, i) => {
    const { outline, edges } = cube(x, y);
    const line = accent ? s.accent : undefined;
    return (
      <g key={i} className={s.move} style={shift(dx, dy)}>
        <Stroke at={i * 180} className={cn(s.solid, line)} d={outline} />
        <Stroke at={i * 180 + 200} className={line} d={edges} />
      </g>
    );
  });
}

const FIGURES: Record<FigureId, () => ReactNode> = {
  statute: Statute,
  signal: Signal,
  router: Router,
  blocks: Blocks,
};

/** Decorative: the row's text already says what the drawing shows. */
export function ProjectFigure({ id }: { id: FigureId }) {
  const Drawing = FIGURES[id];
  return (
    <DrawOnView className="bg-surface">
      <svg viewBox="0 0 320 240" aria-hidden="true" className={s.figure}>
        <Drawing />
      </svg>
    </DrawOnView>
  );
}
