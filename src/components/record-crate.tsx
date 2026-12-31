import {
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Pause, Play } from "lucide-react";

import { ALBUMS, OPEN_SLEEVES, type Album } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** How far the pointer travels before a press counts as a drag instead of a click. */
const DRAG_THRESHOLD = 6;

type Drag = { index: number; x: number; y: number; over: boolean };

export function RecordCrate() {
  const [loaded, setLoaded] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [drag, setDrag] = useState<Drag | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const platterRef = useRef<HTMLDivElement>(null);
  const pressRef = useRef<{ x: number; y: number; dragging: boolean } | null>(
    null,
  );
  const album = loaded === null ? null : ALBUMS[loaded];

  function play(index: number) {
    const audio = audioRef.current;
    if (!audio) return;
    if (index !== loaded) audio.src = ALBUMS[index].preview;
    setLoaded(index);
    // Rejects if the preview can't load or another record interrupts it.
    audio.play().catch(() => {});
  }

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || loaded === null) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  }

  function isOverPlatter(x: number, y: number) {
    const box = platterRef.current?.getBoundingClientRect();
    if (!box) return false;
    const radius = box.width / 2;
    return Math.hypot(x - box.left - radius, y - box.top - radius) <= radius;
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pressRef.current = { x: event.clientX, y: event.clientY, dragging: false };
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLButtonElement>,
    index: number,
  ) {
    const press = pressRef.current;
    if (!press) return;
    const { clientX: x, clientY: y } = event;
    press.dragging ||= Math.hypot(x - press.x, y - press.y) > DRAG_THRESHOLD;
    if (press.dragging) setDrag({ index, x, y, over: isOverPlatter(x, y) });
  }

  function handlePointerUp(
    event: ReactPointerEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (
      pressRef.current?.dragging &&
      isOverPlatter(event.clientX, event.clientY)
    ) {
      play(index);
    }
    setDrag(null);
  }

  function handleClick(event: MouseEvent, index: number) {
    // The click that ends a drag is not a pick. `detail` is 0 for keyboard clicks.
    const dragged = event.detail > 0 && pressRef.current?.dragging;
    pressRef.current = null;
    if (!dragged) play(index);
  }

  return (
    <section id="music" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mb-8 border-b border-border pb-4">
        <h2 className="text-3xl font-bold tracking-[-0.06em] uppercase sm:text-4xl">
          On Rotation
        </h2>
      </div>

      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <div className="grid items-center gap-10 sm:grid-cols-[2fr_3fr]">
        <div className="mx-auto w-full max-w-64 min-w-0 sm:max-w-sm">
          {/* Turntable: a plain aluminum slab, seen from above. */}
          <div className="relative aspect-4/3 w-full rounded-[8%/10.667%] bg-linear-to-b from-[#f7f7f9] to-[#dcdce1] shadow-[inset_0_1px_0_#fff,0_2px_3px_rgb(0_0_0/0.12),0_30px_60px_-20px_rgb(0_0_0/0.35)] dark:from-[#3a3a3e] dark:to-[#202023] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_30px_60px_-20px_#000]">
            <div
              ref={platterRef}
              className={cn(
                "absolute top-[6%] left-[5%] grid h-[88%] place-items-center rounded-full bg-[#c9c9ce] shadow-[inset_0_2px_6px_rgb(0_0_0/0.3)] ring-offset-4 ring-offset-transparent transition-shadow dark:bg-[#111113] aspect-square",
                drag && "ring-2 ring-foreground/25",
                drag?.over && "ring-4 ring-foreground/70",
              )}
            >
              {album ? (
                <Disc
                  key={album.title}
                  album={album}
                  spinning={playing}
                  className="size-[96%] motion-safe:animate-in motion-safe:duration-300 motion-safe:zoom-in-110"
                />
              ) : (
                <p className="translate-y-7 text-center text-xs text-[#515154] dark:text-muted-foreground">
                  Drop here
                </p>
              )}
              <span className="absolute size-[4%] rounded-full bg-linear-to-b from-white to-[#8e8e93] shadow" />
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 400 300"
              className="pointer-events-none absolute inset-0 size-full drop-shadow-[0_6px_5px_rgb(0_0_0/0.3)]"
            >
              <circle cx="340" cy="60" r="24" className="fill-[#b8b8be] dark:fill-[#56565b]" />
              <g
                className="transition-transform duration-700 ease-in-out"
                style={{
                  transformOrigin: "340px 60px",
                  transform: `rotate(${playing ? 33 : 0}deg)`,
                }}
              >
                <path
                  d="M340 30V176"
                  className="stroke-[#8e8e93] dark:stroke-[#d1d1d6]"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <rect x="332" y="168" width="16" height="30" rx="4" className="fill-[#1d1d1f] dark:fill-[#f5f5f7]" />
              </g>
              <circle cx="340" cy="60" r="11" className="fill-[#f5f5f7] dark:fill-[#a1a1a6]" />
            </svg>

            <button
              type="button"
              onClick={togglePlayback}
              disabled={!album}
              aria-label={
                album
                  ? `${playing ? "Pause" : "Play"} preview of ${album.track}`
                  : "Play (pick a record first)"
              }
              className="absolute right-[4%] bottom-[5%] grid aspect-square w-[13%] place-items-center rounded-full bg-linear-to-b from-white to-[#e5e5ea] text-[#1d1d1f] shadow-[0_2px_5px_rgb(0_0_0/0.3)] transition-[scale,opacity] active:scale-95 disabled:opacity-40 dark:from-[#55555a] dark:to-[#3a3a3e] dark:text-white"
            >
              {playing ? (
                <Pause aria-hidden="true" className="size-4 fill-current" />
              ) : (
                <Play aria-hidden="true" className="size-4 fill-current" />
              )}
            </button>
          </div>

            <div className="mt-4 min-h-20" aria-live="polite">
              <p className="font-semibold">
                {album ? album.track : "Pick a record"}
              </p>
              <p className="text-sm text-muted-foreground">
                {album
                  ? `${album.artist}, ${album.title}`
                  : "Drag one onto the player, or just tap it."}
              </p>
              {album && (
                <a
                  href={album.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Listen to ${album.title} on Apple Music (opens in new tab)`}
                  className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  Listen on Apple Music
                </a>
              )}
            </div>
        </div>

        {/* Each sleeve is an edge with its cover leaning back above it. The wide
            column gap leaves room for a record to slide out. */}
        <ul
          aria-label="Favorite albums"
          className="mx-auto grid w-full max-w-72 grid-cols-2 gap-x-10 gap-y-5 sm:max-w-84"
        >
          {ALBUMS.map((item, index) => {
            const current = loaded === index;
            return (
              <li
                key={item.title}
                className={cn(
                  "group relative min-w-0 transition-[scale] duration-500 ease-spring",
                  current && "scale-105",
                  drag?.index === index && "opacity-50",
                )}
              >
                {/* The cover and its record share one leaning plane, so the record
                    slides out of the right side flat, the way the sleeve points. */}
                {/* Reserves the height of the leaning cover. */}
                <span className="block aspect-5/2" />
                {/* The lean is drawn flat (a squash, plus a trapezoid cover). WebKit
                    misdraws 3D transforms while the theme transition runs. */}
                <span className="pointer-events-none absolute inset-x-0 bottom-11 block aspect-square origin-bottom scale-y-[0.38] transition-[scale] duration-500 ease-out group-has-hover:scale-y-[0.43] group-has-focus-visible:scale-y-[0.43]">
                  <Disc
                    album={item}
                    className="absolute inset-[8%] ring-2 ring-white/35 transition-[translate,rotate] duration-500 ease-out group-has-hover:translate-x-[42%] group-has-hover:rotate-90 group-has-focus-visible:translate-x-[42%]"
                  />
                  <img
                    src={item.cover}
                    alt=""
                    draggable={false}
                    className="relative size-full object-cover [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)]"
                  />
                </span>
                <button
                  type="button"
                  onPointerDown={handlePointerDown}
                  onPointerMove={(event) => handlePointerMove(event, index)}
                  onPointerUp={(event) => handlePointerUp(event, index)}
                  onPointerCancel={() => {
                    pressRef.current = null;
                    setDrag(null);
                  }}
                  onClick={(event) => handleClick(event, index)}
                  aria-label={`Play ${item.title} by ${item.artist}`}
                  aria-pressed={current}
                  style={{
                    backgroundColor: item.spine.background,
                    color: item.spine.text,
                  }}
                  className="relative flex h-11 w-full cursor-grab touch-pan-y flex-col items-center justify-center rounded-[3px] px-1.5 text-center text-[0.625rem] leading-tight ring-1 ring-white/10 select-none active:cursor-grabbing"
                >
                  <span className="max-w-full font-semibold">{item.title}</span>
                  <span className="max-w-full opacity-80">{item.artist}</span>
                  {current && playing && <Equalizer />}
                </button>
              </li>
            );
          })}
          {Array.from({ length: OPEN_SLEEVES }, (_, i) => (
            <li
              key={i}
              className="grid h-11 place-items-center self-end rounded-[3px] border border-dashed border-muted-foreground/40 text-xs text-muted-foreground"
            >
              Coming soon
            </li>
          ))}
        </ul>
      </div>

      {drag && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-60 size-32 -translate-1/2"
          style={{ left: drag.x, top: drag.y }}
        >
          <Disc album={ALBUMS[drag.index]} className="size-full shadow-2xl" />
        </div>
      )}
    </section>
  );
}

/** Bouncing bars on the sleeve whose record is playing. */
function Equalizer() {
  return (
    <span
      aria-hidden="true"
      className="absolute right-1 bottom-1 flex h-2 items-end gap-0.5"
    >
      {[0, 0.3, 0.15].map((delay) => (
        <span
          key={delay}
          className="h-full w-0.5 origin-bottom rounded-full bg-current motion-safe:animate-[equalize_0.8s_ease-in-out_infinite]"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </span>
  );
}

function Disc({
  album,
  spinning = false,
  className,
}: {
  album: Album;
  spinning?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("aspect-square rounded-full ring-1 ring-white/15", className)}>
      <div
        className={cn(
          "grid size-full place-items-center rounded-full bg-[repeating-radial-gradient(circle,#0c0c0d_0_2px,#222225_2px_3px)]",
          "motion-safe:animate-[spin_1.8s_linear_infinite]",
          !spinning && "paused",
        )}
      >
        <img
          src={album.cover}
          alt=""
          draggable={false}
          className="size-[38%] rounded-full object-cover"
        />
      </div>
      {/* Light glancing off the grooves stays put while the record turns. */}
      <div className="pointer-events-none relative mt-[-100%] aspect-square rounded-full bg-[conic-gradient(from_20deg,transparent,rgb(255_255_255/0.14)_45deg,transparent_90deg,transparent_180deg,rgb(255_255_255/0.14)_225deg,transparent_270deg)]" />
    </div>
  );
}
