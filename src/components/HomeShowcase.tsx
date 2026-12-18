"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PieceImageTransition } from "./PieceImageTransition";

export interface ShowcaseItem {
  title: string;
  image: string;
  href: string;
  pieceSlug?: string;
}

interface ShowcaseProps {
  kind: "collection" | "piece";
  items: ShowcaseItem[];
  initialIndex?: number;
}

function at<T>(items: T[], position: number) {
  return items[((position % items.length) + items.length) % items.length];
}

export function HomeShowcase({ kind, items, initialIndex = 0 }: ShowcaseProps) {
  const [position, setPosition] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const isCollection = kind === "collection";
  const title = isCollection ? "Collections of the archive" : "New pieces in the gallery";
  const active = at(items, position);
  const count = items.length;
  const move = (step: number) => setPosition((index) => index + step);

  useEffect(() => {
    if (count < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const timer = window.setInterval(() => {
      setPosition((index) => index + 1);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [count, paused]);

  if (!active) return null;

  return (
    <section
      className="home-showcase"
      data-showcase={kind}
      data-count={count}
      aria-label={title}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || count < 2) return;
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (step) {
          event.preventDefault();
          if (event.target instanceof HTMLElement && event.target.closest(".home-showcase__stage")) {
            nextRef.current?.focus({ preventScroll: true });
          }
          move(step);
        }
      }}
    >
      <div className="home-showcase__heading">
        <h2>
          <span className="font-script">{isCollection ? "C" : "N"}</span>
          {isCollection ? "ollections" : "ew pieces"}
          <span className="sr-only">{isCollection ? " of the archive" : " in the gallery"}</span>
        </h2>
        <span aria-hidden="true">{isCollection ? "of the" : "in the"}</span>
        <span aria-hidden="true">{isCollection ? "Archive" : "Gallery"}</span>
      </div>

      <div
        className="home-showcase__stage"
        onPointerDown={(event) => {
          // A swipe must not also activate the thumbnail/link under the finger.
          suppressClick.current = false;
          touchStart.current = event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
        }}
        onPointerCancel={() => { touchStart.current = null; }}
        onPointerUp={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || count < 2) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) < 31 || Math.abs(dx) <= Math.abs(dy) * 1.4) return;
          suppressClick.current = true;
          move(dx < 0 ? 1 : -1);
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
        }}
      >
        {Array.from({ length: 9 }, (_, i) => position + i - 4).map((slot) => {
          const offset = slot - position;
          if (count === 1 && offset !== 0) return null;
          if (count <= 4 && offset === -2) return null;
          const item = at(items, slot);
          const current = offset === 0;
          const preview = Math.abs(offset) <= Math.min(count - 1, 2);
          return (
            <div className="home-showcase__slide" data-offset={offset} key={slot}>
              <PieceImageTransition slug={current ? item.pieceSlug : undefined}>
                <div className="home-showcase__art">
                  <img src={item.image} alt="" draggable={false} loading="lazy" />
                </div>
              </PieceImageTransition>
              {current ? (
                <Link
                  className="home-showcase__hit"
                  data-current=""
                  href={item.href}
                  aria-label={isCollection ? "Explore " + item.title : "View " + item.title}
                />
              ) : preview ? (
                <button
                  type="button"
                  className="home-showcase__hit"
                  aria-label={"Select " + item.title}
                  onClick={(event) => {
                    move(offset);
                    if (event.detail === 0) nextRef.current?.focus();
                  }}
                />
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="home-showcase__footer">
        <div className="home-showcase__caption" aria-live="polite" aria-atomic="true">
          <span key={position}>
            {(() => {
              const parts = active.title.split(" ");
              if (parts.length <= 1) {
                return <span className="text-[#D4C08B]">{active.title}</span>;
              }
              return (
                <>
                  <span className="text-[#D4C08B]">{parts[0]}</span>{" "}
                  {parts.slice(1).join(" ")}
                </>
              );
            })()}
          </span>
        </div>
        <div className="home-showcase__controls">
          <button type="button" aria-label={"Previous " + kind} onClick={() => move(-1)} disabled={count < 2}>‹</button>
          <span>{((position % count + count) % count) + 1} / {count}</span>
          <button ref={nextRef} type="button" aria-label={"Next " + kind} onClick={() => move(1)} disabled={count < 2}>›</button>
        </div>
        <Link href={active.href} className="hero-link">
          {isCollection ? "View collection" : "View piece"}
        </Link>
      </div>
    </section>
  );
}
