import React from "react";
import Shell from "../../components/layout/Shell.jsx";
import AuditLogTable from "../../components/admin/AuditLogTable.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";

export default function AdminAudit() {
  const { audit } = useEvents();
  return (
    <Shell title="Audit Log" subtitle="A read-only trail of every approval, rejection, and status change.">
      <AuditLogTable log={audit} />
    </Shell>
  );
}
