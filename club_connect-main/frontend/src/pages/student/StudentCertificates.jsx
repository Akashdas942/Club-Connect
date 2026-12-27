import React from "react";
import { Award } from "lucide-react";
import Shell from "../../components/layout/Shell.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import CertificateViewer from "../../components/student/CertificateViewer.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";

export default function StudentCertificates() {
  const { events, registrations } = useEvents();
  const eligible = events.filter((e) => e.status === "COMPLETED" && registrations[e.id]);

  return (
    <Shell title="Certificate Wallet" subtitle="Verifiable certificates for events you attended.">
      {eligible.length === 0 ? (
        <EmptyState icon={Award} title="No certificates yet" description="Certificates unlock automatically once you're marked present at a completed event." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {eligible.map((e) => (
            <CertificateViewer key={e.id} event={e} />
          ))}
        </div>
      )}
    </Shell>
  );
}
