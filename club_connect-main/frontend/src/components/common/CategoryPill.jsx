import React from "react";
import { Code2, Mic, Building2, Trophy, Palette, Dumbbell } from "lucide-react";
import { CATEGORY_COLORS } from "../../theme/tokens.js";

const ICONS = {
  Hackathons: Code2,
  "MUN / Debates": Mic,
  "Career & Seminars": Building2,
  Competitions: Trophy,
  Cultural: Palette,
  Sports: Dumbbell,
};

export default function CategoryPill({ category }) {
  const color = CATEGORY_COLORS[category] || CATEGORY_COLORS.Competitions;
  const Icon = ICONS[category] || Trophy;
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap"
      style={{ background: color + "1a", color }}
    >
      <Icon size={12} strokeWidth={2} /> {category}
    </span>
  );
}
