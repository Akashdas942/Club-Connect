import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Shell from "../../components/layout/Shell.jsx";
import QRScannerModal from "../../components/committee/QRScannerModal.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import { ScanLine } from "lucide-react";
import { useEvents } from "../../store/useEventsStore.jsx";

export default function CommitteeScanner() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { events, markAttendance } = useEvents();
  const event = events.find((e) => e.id === eventId) || events.find((e) => ["REGISTRATION_OPEN", "REGISTRATION_CLOSED"].includes(e.status));

  return (
    <Shell title="Live Attendance Scanner" subtitle="Scan or manually check students in on event day.">
      {event ? (
        <div className="max-w-3xl">
          <QRScannerModal event={event} onMarkAttendance={markAttendance} />
        </div>
      ) : (
        <EmptyState icon={ScanLine} title="No open event to scan for" description="Publish and open registration on an event to start scanning attendance." />
      )}
    </Shell>
  );
}
