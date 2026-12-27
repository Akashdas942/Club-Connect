import React from "react";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

export default function Shell({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-appbg font-sans">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Topbar title={title} subtitle={subtitle} />
        <main className="px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
