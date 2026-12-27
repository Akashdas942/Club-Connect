import React from "react";
import Shell from "../../components/layout/Shell.jsx";
import ApprovalQueue from "../../components/admin/ApprovalQueue.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";

export default function AdminApprovals() {
  const { events, decideEvent } = useEvents();

  return (
    <Shell title="Event Approvals" subtitle="Review and decide on events submitted by committees.">
      <ApprovalQueue events={events} onDecide={decideEvent} />
    </Shell>
  );
}
