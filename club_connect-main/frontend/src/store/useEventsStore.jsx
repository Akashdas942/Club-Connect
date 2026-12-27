import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import {
  initialEvents,
  pendingCommittees,
  initialAudit,
} from "../data/mockData.js";

/**
 * This is the "server state" side of the PRD's split (Section 1.4A). In the
 * real app this data is owned by TanStack Query, keyed like
 * ['events','discover',filters] / ['registrations','me'] / etc, with
 * mutations posting through src/lib/apiClient.js. For this scaffold it's a
 * plain context so the whole thing runs with zero backend — replace the
 * function bodies below with real `useQuery` / `useMutation` calls one at a
 * time as your Express endpoints come online; every page below only calls
 * `useEvents()`, so they won't need to change.
 */
const EventsContext = createContext(null);

export function EventsProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);
  const [committees, setCommittees] = useState(pendingCommittees);
  const [audit, setAudit] = useState(initialAudit);
  const [registrations, setRegistrations] = useState({
    ev6: { status: "CONFIRMED" },
    ev7: { status: "CONFIRMED" },
  });
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Registration for HackSomaiya 6.0 closes in 3 days.", read: false },
    { id: 2, text: "Your CodeClash Rapid-Fire seat is confirmed.", read: false },
    { id: 3, text: "Placement Prep: System Design 101 was just published.", read: true },
  ]);

  // POST /events/:id/register
  const registerForEvent = useCallback((event) => {
    setRegistrations((prev) => {
      if (prev[event.id]) return prev; // already registered
      const full = event.seatsFilled >= event.seatsTotal;
      return {
        ...prev,
        [event.id]: full
          ? { status: "WAITLISTED", position: Math.floor(Math.random() * 6) + 1 }
          : { status: "CONFIRMED" },
      };
    });
    setEvents((prev) =>
      prev.map((e) =>
        e.id === event.id && e.seatsFilled < e.seatsTotal
          ? { ...e, seatsFilled: e.seatsFilled + 1 }
          : e
      )
    );
  }, []);

  // DELETE /registrations/:id
  const cancelRegistration = useCallback((event) => {
    setRegistrations((prev) => {
      const next = { ...prev };
      delete next[event.id];
      return next;
    });
    setEvents((prev) =>
      prev.map((e) =>
        e.id === event.id ? { ...e, seatsFilled: Math.max(0, e.seatsFilled - 1) } : e
      )
    );
  }, []);

  // PATCH /events/:id/submit
  const submitEventForApproval = useCallback((eventId) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, status: "PENDING_APPROVAL" } : e))
    );
  }, []);

  // POST /events
  const createEvent = useCallback((form, committee = "CSI") => {
    setEvents((prev) => [
      ...prev,
      {
        id: "ev" + (prev.length + 1),
        title: form.title,
        committee,
        category: form.category,
        date: form.date || "2026-10-10",
        time: form.time || "10:00 AM",
        venue: form.venue,
        seatsTotal: Number(form.seats) || 60,
        seatsFilled: 0,
        status: "DRAFT",
        match: null,
        banner: `https://picsum.photos/seed/${encodeURIComponent(form.title || "event")}/640/400`,
        desc: form.desc || "Details coming soon.",
      },
    ]);
  }, []);

  // PATCH /committees/:id/approve | /reject
  const decideCommittee = useCallback((id, action) => {
    setCommittees((prev) => {
      const c = prev.find((x) => x.id === id);
      if (c) {
        setAudit((a) => [
          {
            id: a.length + 1,
            actor: "Super Admin",
            action: action === "approve" ? "Approved committee" : "Rejected committee",
            target: c.name,
            time: "just now",
          },
          ...a,
        ]);
      }
      return prev.filter((x) => x.id !== id);
    });
  }, []);

  // PATCH /events/:id/status
  const decideEvent = useCallback((id, action, reason) => {
    setEvents((prev) => {
      const e = prev.find((x) => x.id === id);
      if (e) {
        setAudit((a) => [
          {
            id: a.length + 1,
            actor: "Super Admin",
            action: action === "approve" ? "Approved event" : "Rejected event",
            target: e.title,
            time: "just now",
          },
          ...a,
        ]);
      }
      return prev.map((x) =>
        x.id === id
          ? { ...x, status: action === "approve" ? "REGISTRATION_OPEN" : "REJECTED", rejectionReason: reason }
          : x
      );
    });
  }, []);

  // POST /attendance/scan
  const markAttendance = useCallback((eventId, rollNo) => {
    // In the real app this hits the backend and returns student details.
    // Here we just log it into the audit trail for visibility.
    setAudit((a) => [
      { id: a.length + 1, actor: "Scanner", action: "Checked in", target: rollNo, time: "just now" },
      ...a,
    ]);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const value = useMemo(
    () => ({
      events,
      committees,
      audit,
      registrations,
      notifications,
      registerForEvent,
      cancelRegistration,
      submitEventForApproval,
      createEvent,
      decideCommittee,
      decideEvent,
      markAttendance,
      markNotificationRead,
    }),
    [events, committees, audit, registrations, notifications, registerForEvent, cancelRegistration, submitEventForApproval, createEvent, decideCommittee, decideEvent, markAttendance, markNotificationRead]
  );

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}

export function useEvents() {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error("useEvents must be used inside <EventsProvider>");
  return ctx;
}
