import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import EventCard from "../events/EventCard.jsx";
import { T } from "../../theme/tokens.js";

export default function RecommendedCarousel({ events, onOpen }) {
  const trackRef = useRef(null);
  const scrollBy = (dx) => trackRef.current?.scrollBy({ left: dx, behavior: "smooth" });

  const ranked = [...events]
    .filter((e) => e.match != null && e.status === "REGISTRATION_OPEN")
    .sort((a, b) => b.match - a.match);

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles size={17} style={{ color: T.accent }} />
          <h2 className="font-display font-semibold text-lg" style={{ color: T.heading }}>
            Recommended for you
          </h2>
        </div>
        <div className="flex gap-1.5">
          <button onClick={() => scrollBy(-320)} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50">
            <ChevronLeft size={15} />
          </button>
          <button onClick={() => scrollBy(320)} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50">
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
      <div ref={trackRef} className="flex gap-4 overflow-x-auto pb-2 snap-x scroll-smooth [scrollbar-width:none]">
        {ranked.map((e) => (
          <div key={e.id} className="w-72 shrink-0 snap-start">
            <EventCard event={e} onOpen={onOpen} variant="recommended" />
          </div>
        ))}
      </div>
    </section>
  );
}
