// Mock data layer. Every function here has a matching REST contract call
// commented above it (see the PRD, Section 1.5) — swap the body for a real
// axios call to `apiClient` once your backend is ready and nothing else in
// the app needs to change, because pages only ever import from
// `src/store/useEventsStore.jsx`, not from this file directly.

export const COMMITTEES = {
  CSI: {
    name: "CSI",
    full: "Computer Society of India — KJSIT Chapter",
    logo: "https://picsum.photos/seed/csi-logo/120/120",
  },
  IETE: {
    name: "IETE",
    full: "Institution of Electronics & Telecom Engineers",
    logo: "https://picsum.photos/seed/iete-logo/120/120",
  },
};

// Deterministic placeholder banners — swap `seed/<name>` for real uploaded
// event banners once the MediaUploader / backend is wired up.
const banner = (seed) => `https://picsum.photos/seed/${seed}/640/400`;

export const initialEvents = [
  { id: "ev1", title: "HackSomaiya 6.0", committee: "CSI", category: "Hackathons", date: "2026-09-20", time: "9:00 AM", venue: "Innovation Lab, Block C", seatsTotal: 200, seatsFilled: 176, status: "REGISTRATION_OPEN", match: 96, banner: banner("hacksomaiya"), desc: "A 24-hour build sprint for teams of up to 4, open to all years and departments. Bring a laptop and an idea worth shipping." },
  { id: "ev2", title: "Circuit Debate: AI Regulation", committee: "IETE", category: "MUN / Debates", date: "2026-09-14", time: "4:00 PM", venue: "Seminar Hall 2", seatsTotal: 80, seatsFilled: 80, status: "REGISTRATION_OPEN", match: 74, banner: banner("circuitdebate"), desc: "A parliamentary-style debate on emerging AI policy, judged by faculty from the ENTC department." },
  { id: "ev3", title: "Placement Prep: System Design 101", committee: "CSI", category: "Career & Seminars", date: "2026-09-11", time: "2:00 PM", venue: "Auditorium", seatsTotal: 150, seatsFilled: 61, status: "REGISTRATION_OPEN", match: 88, banner: banner("sysdesign"), desc: "A hands-on walkthrough of system design fundamentals for third and final year students heading into placement season." },
  { id: "ev4", title: "CodeClash Rapid-Fire", committee: "CSI", category: "Competitions", date: "2026-09-25", time: "11:00 AM", venue: "CS Lab 4", seatsTotal: 60, seatsFilled: 60, status: "REGISTRATION_OPEN", match: 91, banner: banner("codeclash"), desc: "Timed competitive programming rounds, solo entries only. Top 3 win vouchers and a fast-tracked CSI core interview." },
  { id: "ev5", title: "Somaiya Sound Circuit", committee: "IETE", category: "Cultural", date: "2026-09-18", time: "6:00 PM", venue: "Open Air Theatre", seatsTotal: 300, seatsFilled: 244, status: "REGISTRATION_OPEN", match: 52, banner: banner("soundcircuit"), desc: "An evening of live acts from campus bands, judged for the inter-committee cultural trophy." },
  { id: "ev6", title: "Signal Processing Workshop", committee: "IETE", category: "Career & Seminars", date: "2026-08-30", time: "10:00 AM", venue: "ENTC Lab 1", seatsTotal: 50, seatsFilled: 50, status: "COMPLETED", match: 80, banner: banner("signalproc"), desc: "Two-hour applied workshop on digital signal processing with MATLAB exercises." },
  { id: "ev7", title: "Founders' Fireside", committee: "CSI", category: "Career & Seminars", date: "2026-08-22", time: "3:00 PM", venue: "Seminar Hall 1", seatsTotal: 120, seatsFilled: 120, status: "COMPLETED", match: 67, banner: banner("fireside"), desc: "An informal Q&A with two KJSIT alumni who founded early-stage startups." },
  { id: "ev8", title: "IETE Inter-College Quiz", committee: "IETE", category: "Competitions", date: "2026-09-29", time: "1:00 PM", venue: "Seminar Hall 2", seatsTotal: 40, seatsFilled: 12, status: "PENDING_APPROVAL", match: null, banner: banner("ietequiz"), desc: "Electronics and telecom themed quiz, teams of two, open to neighbouring colleges." },
  { id: "ev9", title: "Campus 5-a-side Cup", committee: "CSI", category: "Sports", date: "2026-10-02", time: "7:00 AM", venue: "Sports Ground", seatsTotal: 100, seatsFilled: 0, status: "DRAFT", match: null, banner: banner("5aside"), desc: "Inter-department football tournament, knockout format." },
];

export const pendingCommittees = [
  { id: "c1", name: "Robotics Club", category: "Technical", advisor: "Dr. A. Kulkarni", email: "robotics.lead@kjsit.edu.in", logo: banner("robotics-club") },
];

export const initialAudit = [
  { id: 1, actor: "Super Admin", action: "Approved event", target: "HackSomaiya 6.0", time: "2026-09-05 11:20" },
  { id: 2, actor: "Super Admin", action: "Rejected event", target: "Midnight Movie Marathon", time: "2026-09-04 16:02" },
  { id: 3, actor: "Super Admin", action: "Approved committee", target: "IETE", time: "2026-08-30 09:15" },
];

export const registrationTrend = [
  { month: "Apr", registrations: 210 }, { month: "May", registrations: 180 },
  { month: "Jun", registrations: 90 }, { month: "Jul", registrations: 260 },
  { month: "Aug", registrations: 340 }, { month: "Sep", registrations: 410 },
];

export const clubComparison = [
  { name: "CSI", events: 14, registrations: 980 },
  { name: "IETE", events: 9, registrations: 540 },
];

export const feedbackDistribution = [
  { name: "5 star", value: 58 }, { name: "4 star", value: 27 },
  { name: "3 star", value: 10 }, { name: "≤2 star", value: 5 },
];

// Demo accounts for the mock AuthContext — replace with a real
// POST /auth/login call once the backend exists (see src/lib/apiClient.js).
export const DEMO_USERS = {
  "student@kjsit.edu.in": {
    password: "student123",
    role: "student",
    name: "Aditi Rao",
    rollNo: "TE-CS-042",
    department: "Computer Engineering",
    year: "TE",
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  "csi.admin@kjsit.edu.in": {
    password: "csi123",
    role: "committee_admin",
    name: "Rohan Mehta",
    committee: "CSI",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  "admin@kjsit.edu.in": {
    password: "admin123",
    role: "super_admin",
    name: "Dr. Priya Nair",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
};

export const SHOWCASE_GALLERY = [
  { id: "s1", title: "HackSomaiya 5.0 — Winners", image: banner("showcase1"), committee: "CSI" },
  { id: "s2", title: "IETE Robotics Meet", image: banner("showcase2"), committee: "IETE" },
  { id: "s3", title: "Founders' Fireside Recap", image: banner("showcase3"), committee: "CSI" },
  { id: "s4", title: "Somaiya Sound Circuit '25", image: banner("showcase4"), committee: "IETE" },
];
