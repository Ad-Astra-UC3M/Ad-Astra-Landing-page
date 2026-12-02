import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export function CoverflowCarousel({
  slides,
  rotate = 44,
  depth = 0.6,
  perspective = 3,
  falloff = 0.56,
  fade = 0.1,
  cardWidth = "clamp(148px, 22vw, 260px)",
  gap = 0.05,
  loop = true,
  showCaption = false,
  showPagination = false,
  showNavigation = false,
  label = "Cover carousel",
  className,
  cardClassName,
}) {
  const count = slides.length;
  // Two cards cannot form a ring: its halfway fade would hide the other card.
  const canLoop = loop && count > 2;

  const frameRef = React.useRef(null);
  const cardRefs = React.useRef([]);
  /** Fractional card index at the centre. The single source of truth. */
  const posRef = React.useRef(0);
  /** Where the current settle is headed. Stepping off `pos` instead would
      swallow a keypress that lands mid-flight, before the round-off moves. */
  const targetRef = React.useRef(0);
  const widthRef = React.useRef(0);
  const rafRef = React.useRef(null);
  const dragRef = React.useRef(null);

  const [selected, setSelected] = React.useState(0);

  /** Nearest whole card, folded back into 0..count-1. */
  const indexAt = React.useCallback(
    (pos) => count ? ((Math.round(pos) % count) + count) % count : 0,
    [count],
  );

  // Paint straight to the DOM. Sixty state updates a second would re-render
  // every card for numbers React never needs to see.
  const paint = React.useCallback(() => {
    const width = widthRef.current;
    if (!width) return;
    const pitch = width * (1 + gap);
    const pos = posRef.current;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      // Fold the distance into the shorter way round the ring. This is the
      // whole looping mechanism — no cloned nodes, no shuffling the DOM.
      let offset = index - pos;
      if (canLoop) {
        offset = ((offset % count) + count) % count;
        if (offset > count / 2) offset -= count;
      }

      const distance = Math.abs(offset);
      // Both the tilt and the recession ease off as cards travel out —
      // doubling the distance adds only about half again as much of each.
      // A linear ramp folds the second card shut; this keeps it readable.
      const ramp = Math.pow(distance, falloff);
      // Capped short of edge-on so a far card never turns its back.
      const tilt = Math.min(rotate * ramp, 82) * Math.sign(offset);

      card.style.transform =
        `translateX(calc(-50% + ${offset * pitch}px)) ` +
        `translateZ(${-depth * width * ramp}px) rotateY(${-tilt}deg)`;

      // A card is teleported across the ring at exactly half a turn out, so it
      // has to be gone by then or the jump is visible.
      const edge = canLoop ? Math.min(1, Math.max(0, count / 2 - distance)) : 1;
      card.style.opacity = String(Math.max(0, 1 - fade * distance) * edge);
      card.style.zIndex = String(100 - Math.round(distance));
    });
  }, [count, depth, fade, falloff, gap, canLoop, rotate]);

  const settle = React.useCallback(
    (target) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      targetRef.current = target;
      setSelected(indexAt(target));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        posRef.current = target;
        rafRef.current = null;
        paint();
        return;
      }

      const step = () => {
        const remaining = target - posRef.current;
        if (Math.abs(remaining) < 0.0004) {
          posRef.current = target;
          paint();
          rafRef.current = null;
          return;
        }
        // ponytail: exponential ease-out, not a spring. Swap in a spring only
        // if the settle needs overshoot.
        posRef.current += remaining * 0.16;
        paint();
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [indexAt, paint],
  );

  const clamp = React.useCallback(
    (pos) => (canLoop ? pos : Math.max(0, Math.min(count - 1, pos))),
    [count, canLoop],
  );

  const goTo = React.useCallback(
    (index) => {
      // Take the shorter way round rather than unwinding the whole ring.
      const target = canLoop
        ? index + Math.round((targetRef.current - index) / count) * count
        : index;
      settle(clamp(target));
    },
    [clamp, count, canLoop, settle],
  );

  const nudge = React.useCallback(
    (by) => settle(clamp(Math.round(targetRef.current) + by)),
    [clamp, settle],
  );

  const onPointerDown = (event) => {
    if (count < 2) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    targetRef.current = posRef.current;
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      pos: posRef.current,
      v: 0,
      t: performance.now(),
    };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;

    const pitch = widthRef.current * (1 + gap);
    if (!pitch) return;

    const now = performance.now();
    const previous = posRef.current;
    posRef.current = clamp(drag.pos - (event.clientX - drag.x) / pitch);
    // Cards per second, for the throw.
    drag.v = ((posRef.current - previous) / Math.max(now - drag.t, 1)) * 1000;
    drag.t = now;

    const index = indexAt(posRef.current);
    if (index !== selected) setSelected(index);
    paint();
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    // Let a flick carry, but never more than two cards.
    const carried = Math.max(-2, Math.min(2, drag.v * 0.18));
    settle(clamp(Math.round(posRef.current + carried)));
  };

  // Card width drives pitch, depth and perspective, so it is the only thing
  // worth measuring — and only when the box actually changes.
  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      const card = cardRefs.current[0];
      if (!card) return;
      widthRef.current = card.offsetWidth;
      paint();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [paint]);

  React.useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const active = slides[selected];

  if (!count) return <p className="py-12 text-center">Todavía no hay avatares en este equipo.</p>;

  return (
    <div
      className={["w-full", className].filter(Boolean).join(" ")}
      style={{ "--cf-card": cardWidth }}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="relative bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--color-brand-soft)_22%,transparent),transparent_72%)]">
        <div
          ref={frameRef}
          tabIndex={count > 1 ? 0 : -1}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              nudge(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              nudge(1);
            }
          }}
          // Vertical padding keeps the drop shadows clear of the overflow clip.
          className="cursor-grab overflow-hidden px-2 pb-5 pt-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary active:cursor-grabbing sm:pb-7 sm:pt-8"
          style={{
            perspective: `calc(var(--cf-card) * ${perspective})`,
            // Horizontal drag is ours; the page keeps vertical scrolling.
            touchAction: "pan-y",
          }}
        >
          <div
            className="relative select-none"
            style={{
              height: "var(--cf-card)",
              transformStyle: "preserve-3d",
            }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${count}`}
                className={[
                  "absolute left-1/2 top-0 aspect-square overflow-hidden rounded-lg bg-brand-surface shadow-[0_6px_18px_color-mix(in_oklab,var(--color-brand-ink)_12%,transparent)] will-change-transform",
                  cardClassName,
                ].filter(Boolean).join(" ")}
                style={{ width: "var(--cf-card)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  draggable={false}
                  decoding="async"
                  className="h-full w-full select-none object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {showNavigation && count > 1 && (
          <>
            <button
              type="button"
              aria-label="Avatar anterior"
              disabled={!canLoop && selected === 0}
              onClick={() => nudge(-1)}
              className="absolute left-3 top-1/2 z-200 -translate-y-1/2 cursor-pointer rounded-full bg-brand-surface p-3 text-brand-ink transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:transition-none sm:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Avatar siguiente"
              disabled={!canLoop && selected === count - 1}
              onClick={() => nudge(1)}
              className="absolute right-3 top-1/2 z-200 -translate-y-1/2 cursor-pointer rounded-full bg-brand-surface p-3 text-brand-ink transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:transition-none sm:right-6"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {showCaption && active?.title && (
        <div
          aria-live="polite"
          aria-atomic="true"
          className="mx-auto min-h-24 max-w-xl px-6 pt-2 text-center font-astra-serif text-brand-ink"
        >
          <p className="text-balance text-2xl font-semibold leading-tight sm:text-3xl">
            {active.title}
          </p>
          {active.subtitle && (
            <p className="mt-2 text-lg text-brand-ink/80">
              {active.subtitle}
            </p>
          )}
          {active.meta && active.meta.length > 0 && (
            <dl className="mt-2 flex flex-wrap items-baseline justify-center gap-x-3 text-lg text-brand-ink/80">
              {active.meta.map((row) => (
                <div key={row.label} className="flex items-baseline gap-1.5">
                  <dt className="sr-only">{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}

      {showPagination && count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Ver avatar ${index + 1}`}
              aria-current={index === selected}
              onClick={() => goTo(index)}
              className={[
                "size-6 rounded-full border-8 border-brand-surface bg-brand-primary transition-opacity focus-visible:outline-2 focus-visible:outline-brand-primary",
                index === selected ? "opacity-100" : "opacity-30",
              ].filter(Boolean).join(" ")}
            />
          ))}
        </div>
      )}
    </div>
  );
}


// // --- Demo ---
// // This is a file with a demo for your component
// // That's what users will see in the preview
// // Create new files in this directory to add more demos
// "use client";
// 
// // Uses the CoverflowCarousel exported above.
// 
// const R2 = "https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/stock-images";
// const UNSPLASH = (id) =>
//   `https://images.unsplash.com/photo-${id}?w=640&h=640&fit=crop&q=70&auto=format`;
//  
// const SLIDES = [
//   {
//     src: `${R2}/767d99bb371a54d0d36751e8cecae43c.jpg`,
//     alt: "Diver silhouetted inside a sunset seascape shaped like a profile",
//     title: "Tidewater",
//     subtitle: "Long Player",
//     meta: [
//       { label: "Year", value: "2019" },
//       { label: "Producer", value: "Ada Ferrow" },
//       { label: "Length", value: "3:42" },
//     ],
//   },
//   {
//     src: `${R2}/821d815affa6496c39cbdeeec7a84603.jpg`,
//     alt: "Double-exposure portrait blended with a city skyline at dusk",
//     title: "Nightshift",
//     subtitle: "Long Player",
//     meta: [
//       { label: "Year", value: "2021" },
//       { label: "Producer", value: "Kell Mora" },
//       { label: "Length", value: "4:08" },
//     ],
//   },
//   {
//     src: `${R2}/937438c560ada1c83317f2c11b3454b0.jpg`,
//     alt: "Motion-blurred side-profile portrait against a deep orange backdrop",
//     title: "Overexposed",
//     subtitle: "Single",
//     meta: [
//       { label: "Year", value: "2018" },
//       { label: "Producer", value: "Juno Vale" },
//       { label: "Length", value: "2:57" },
//     ],
//   },
//   {
//     src: `${R2}/98f89cb9994f5c382ab964062c4039db.jpg`,
//     alt: "Figure holding a racket that dissolves into a swirling cloud at dusk",
//     title: "Slow Bloom",
//     subtitle: "EP",
//     meta: [
//       { label: "Year", value: "2022" },
//       { label: "Producer", value: "Rue Alcott" },
//       { label: "Length", value: "3:15" },
//     ],
//   },
//   {
//     src: `${R2}/ddcbee38be8b7274e19e132d7ab35b53.jpg`,
//     alt: "Hand gesture with a cutout of a bird flying through the fingers",
//     title: "Open Palm",
//     subtitle: "Single",
//     meta: [
//       { label: "Year", value: "2020" },
//       { label: "Producer", value: "Ada Ferrow" },
//       { label: "Length", value: "3:01" },
//     ],
//   },
//   {
//     src: UNSPLASH("1470071459604-3b5ec3a7fe05"),
//     alt: "Fog rolling through a forested valley at first light",
//     title: "Low Country",
//     subtitle: "Long Player",
//     meta: [
//       { label: "Year", value: "2017" },
//       { label: "Producer", value: "Sim Oyo" },
//       { label: "Length", value: "5:20" },
//     ],
//   },
//   {
//     src: UNSPLASH("1500534314209-a25ddb2bd429"),
//     alt: "Sunlit dune ridge under a hard blue sky",
//     title: "Dry Season",
//     subtitle: "EP",
//     meta: [
//       { label: "Year", value: "2016" },
//       { label: "Producer", value: "Juno Vale" },
//       { label: "Length", value: "2:44" },
//     ],
//   },
//   {
//     src: UNSPLASH("1441974231531-c6227db76b6e"),
//     alt: "Sunlight breaking through a dense stand of trees",
//     title: "Understory",
//     subtitle: "Single",
//     meta: [
//       { label: "Year", value: "2023" },
//       { label: "Producer", value: "Kell Mora" },
//       { label: "Length", value: "3:38" },
//     ],
//   },
//   {
//     src: UNSPLASH("1493246507139-91e8fad9978e"),
//     alt: "Pastel abstract of coloured smoke against a pale ground",
//     title: "Paper Lantern",
//     subtitle: "Single",
//     meta: [
//       { label: "Year", value: "2021" },
//       { label: "Producer", value: "Rue Alcott" },
//       { label: "Length", value: "2:19" },
//     ],
//   },
//   {
//     src: UNSPLASH("1501785888041-af3ef285b470"),
//     alt: "Mountain lake mirroring a ridgeline at dusk",
//     title: "Still Water",
//     subtitle: "Long Player",
//     meta: [
//       { label: "Year", value: "2015" },
//       { label: "Producer", value: "Ada Ferrow" },
//       { label: "Length", value: "4:51" },
//     ],
//   },
//   {
//     src: UNSPLASH("1465101162946-4377e57745c3"),
//     alt: "Long exposure of light trails over a dark landscape",
//     title: "Third Rail",
//     subtitle: "EP",
//     meta: [
//       { label: "Year", value: "2024" },
//       { label: "Producer", value: "Sim Oyo" },
//       { label: "Length", value: "3:07" },
//     ],
//   },
//   {
//     src: UNSPLASH("1519681393784-d120267933ba"),
//     alt: "Snow-covered peak lit by a cold morning sun",
//     title: "Undertow",
//     subtitle: "Single",
//     meta: [
//       { label: "Year", value: "2020" },
//       { label: "Producer", value: "Juno Vale" },
//       { label: "Length", value: "3:29" },
//     ],
//   },
// ];
//  
// // ONLY DEFAULT EXPORT WILL BE TREATED AS A DEMO
// // export default function DemoOne() {
// //   return (
// //     <div className="w-full overflow-hidden bg-background py-6">
// //       <CoverflowCarousel slides={SLIDES} showCaption />
// //     </div>
// //   );
// // }
// 
