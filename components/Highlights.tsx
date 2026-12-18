"use client";

import { useEffect, useRef, useState } from "react";
import { Laptop, Phone } from "@/components/Device";
import { Picture } from "@/components/Picture";
import { highlightCards, highlights } from "@/content/site";

const devices = { laptop: Laptop, phone: Phone, none: Picture };

export function Highlights() {
  const list = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Disable an arrow when there is nothing left to scroll
  function updateEdges() {
    const { scrollLeft, scrollWidth, clientWidth } = list.current!;
    setEdges({ start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 });
  }
  useEffect(() => {
    updateEdges();
    addEventListener("resize", updateEdges);
    return () => removeEventListener("resize", updateEdges);
  }, []);

  function move(direction: 1 | -1) {
    const [first, second] = list.current!.children as HTMLCollectionOf<HTMLElement>;
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    list.current!.scrollBy({ left: direction * step });
  }

  return (
    <section className="highlights" id="highlights">
      <div className="section-head">
        <h2>{highlights.title}</h2>
        <div className="arrows">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction < 0 ? "Previous" : "Next"}
              disabled={direction < 0 ? edges.start : edges.end}
              onClick={() => move(direction)}
            >
              <svg viewBox="0 0 10 16" aria-hidden="true">
                <path d={direction < 0 ? "M8 2 2 8l6 6" : "m2 2 6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <ul className="cards" ref={list} onScroll={updateEdges} tabIndex={0} aria-label={highlights.title}>
        {highlightCards.map((card) => {
          const Visual = devices[card.device];
          return (
            <li key={card.id} className="card" data-tone={card.tone} data-device={card.device}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <Visual picture={card.picture} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
