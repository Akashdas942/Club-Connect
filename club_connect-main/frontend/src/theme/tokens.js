export const T = {
  primary: "#4F46E5",
  primaryHover: "#4338CA",
  heading: "#0F172A",
  body: "#475569",
  sidebar: "#1E1B4B",
  bg: "#F8FAFC",
  surface: "#FFFFFF",
  accent: "#8B5CF6",
  link: "#2563EB",
  success: "#10B981",
  pending: "#F59E0B",
  danger: "#EF4444",
};

export const STATUS_BADGE_MAP = {
  DRAFT: { label: "Draft", bg: "#47556922", text: "#475569" },
  PENDING_APPROVAL: { label: "Pending approval", bg: "#F59E0B22", text: "#F59E0B" },
  REJECTED: { label: "Rejected", bg: "#EF444422", text: "#EF4444" },
  APPROVED: { label: "Approved", bg: "#2563EB22", text: "#2563EB" },
  PUBLISHED: { label: "Published", bg: "#4F46E522", text: "#4F46E5" },
  REGISTRATION_OPEN: { label: "Registration open", bg: "#10B98122", text: "#10B981" },
  REGISTRATION_CLOSED: { label: "Registration closed", bg: "#0F172A1A", text: "#0F172A" },
  EVENT_ONGOING: { label: "Ongoing", bg: "#8B5CF622", text: "#8B5CF6" },
  COMPLETED: { label: "Completed", bg: "#10B98122", text: "#10B981" },
  POST_EVENT_REVIEW: { label: "In review", bg: "#F59E0B22", text: "#F59E0B" },
  ARCHIVED: { label: "Archived", bg: "#47556922", text: "#475569" },
};

export const CATEGORY_COLORS = {
  Hackathons: "#4F46E5",
  "MUN / Debates": "#8B5CF6",
  "Career & Seminars": "#2563EB",
  Competitions: "#F59E0B",
  Cultural: "#EC4899",
  Sports: "#10B981",
};

export const PIE_COLORS = [T.success, T.primary, T.pending, T.danger];
