import React from "react";
import { STATUS_BADGE_MAP } from "../../theme/tokens.js";

export default function StatusBadge({ status }) {
  const s = STATUS_BADGE_MAP[status] || STATUS_BADGE_MAP.DRAFT;
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap"
      style={{ background: s.bg, color: s.text }}
    >
      {s.label}
    </span>
  );
}
