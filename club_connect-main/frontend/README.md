# KJSIT Smart Campus Opportunity Hub — Frontend

A fully-navigable React frontend built from the PRD: role-based dashboards for
**Student**, **Committee Admin**, and **Super Admin**, working mock data,
interactive QR pass/scanner simulations, charts, and a folder layout designed
so you can drop in a real Node/Express + MySQL backend without restructuring
anything.

## Quick start

```bash
npm install
npm run dev
```

Then open the printed local URL and sign in with one of the demo accounts
shown on the login screen (or click a demo-account card to autofill it):

| Role            | Email                     | Password    |
|-----------------|---------------------------|-------------|
| Student         | student@kjsit.edu.in      | student123  |
| Committee Admin | csi.admin@kjsit.edu.in    | csi123      |
| Super Admin     | admin@kjsit.edu.in        | admin123    |

## Folder structure

```
src/
  auth/              Mock auth context + route guard (RequireAuth)
  router/            AppRouter.jsx — every route from the PRD's routing map
  store/             Zustand UI store (modals, scanner state) +
                     EventsProvider context (mock "server state": events,
                     registrations, committees, audit log)
  data/               mockData.js — all seed data, in one place, so it's
                     obvious what to replace with real API responses
  lib/               apiClient.js — pre-wired Axios instance (baseURL,
                     auth header injection, 401 handling) ready for your
                     backend; nothing calls it yet
  components/
    common/          StatusBadge, CategoryPill, StatCard, Modal, EmptyState
    layout/          Shell, Sidebar, Topbar
    events/          EventCard, EventGrid, FilterBar, EventDetailsModal
    student/         RecommendedCarousel, QRPassModal, CertificateViewer
    committee/       EventForm (5-step wizard), QRScannerModal, RegistrationTable
    admin/           ApprovalQueue, CommitteeApprovalCard, AuditLogTable
    charts/          AnalyticsChartGroup (Recharts line/bar/pie panels)
  pages/
    public/          LandingPage, ShowcasePage, CertificateVerifierPage
    auth/            LoginPage
    student/         Home, Discover, Registrations, Certificates,
                     Notifications, Profile
    committee/       Dashboard, Events, CreateEvent, Scanner, Analytics
    admin/           Dashboard, Committees, Approvals, Analytics, Audit
```

## Connecting your backend

Everything is deliberately routed through two seams so you can swap mock
data for real API calls one feature at a time:

1. **`src/lib/apiClient.js`** — a configured Axios instance. Set
   `VITE_API_BASE_URL` in a `.env.local` file (copy `.env.example`) to point
   it at your Express server.

2. **`src/store/useEventsStore.jsx`** — every page reads and mutates data
   through `useEvents()` from this file. Each function (`registerForEvent`,
   `createEvent`, `decideEvent`, `markAttendance`, …) has a comment above it
   noting the exact REST endpoint it stands in for (matches PRD Section
   1.5's endpoint table). Replace the body of one function at a time with a
   real `apiClient` call — the components calling `useEvents()` don't need
   to change.

3. **`src/auth/AuthContext.jsx`** — replace the `login()` body with a real
   `POST /auth/login` call once your backend issues JWTs, following the
   comment inline. `RequireAuth.jsx` already gates every protected route by
   role.

If you introduce TanStack Query for real caching/background-refetch (as the
original PRD specifies), `main.jsx` already wraps the app in a
`QueryClientProvider`, so you can start adding `useQuery`/`useMutation`
calls in the store file without any other setup.

## Notes on the current (mock) state

- All images are placeholder URLs (`picsum.photos`, `i.pravatar.cc`) so the
  UI never looks empty — swap `event.banner` etc. for real uploaded URLs
  once `MediaUploader` posts to a real endpoint.
- The QR scanner (`QRScannerModal`) simulates a scan with a timer instead of
  requesting camera access, so you can demo the whole attendance flow
  without HTTPS/camera permissions. Swap `simulateScan()` for a real
  `html5-qrcode` `Html5QrcodeScanner` instance when you're ready — the
  surrounding state machine (`scannerStatus`, results list, manual
  fallback) is already built to receive it.
- Certificates and QR passes render client-side with `qrcode.react`; the
  payload only ever encodes an ID, matching the PRD's "no PII in the QR"
  rule.
