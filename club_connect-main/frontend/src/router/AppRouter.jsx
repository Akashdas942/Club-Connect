import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import RequireAuth from "../auth/RequireAuth.jsx";

import LandingPage from "../pages/public/LandingPage.jsx";
import ShowcasePage from "../pages/public/ShowcasePage.jsx";
import CertificateVerifierPage from "../pages/public/CertificateVerifierPage.jsx";
import LoginPage from "../pages/auth/LoginPage.jsx";
import NotFound from "../pages/NotFound.jsx";
import Unauthorized from "../pages/Unauthorized.jsx";

import StudentHome from "../pages/student/StudentHome.jsx";
import StudentDiscover from "../pages/student/StudentDiscover.jsx";
import StudentRegistrations from "../pages/student/StudentRegistrations.jsx";
import StudentCertificates from "../pages/student/StudentCertificates.jsx";
import StudentNotifications from "../pages/student/StudentNotifications.jsx";
import StudentProfile from "../pages/student/StudentProfile.jsx";

import CommitteeDashboard from "../pages/committee/CommitteeDashboard.jsx";
import CommitteeEvents from "../pages/committee/CommitteeEvents.jsx";
import CommitteeCreateEvent from "../pages/committee/CommitteeCreateEvent.jsx";
import CommitteeScanner from "../pages/committee/CommitteeScanner.jsx";
import CommitteeAnalytics from "../pages/committee/CommitteeAnalytics.jsx";

import AdminDashboard from "../pages/admin/AdminDashboard.jsx";
import AdminCommittees from "../pages/admin/AdminCommittees.jsx";
import AdminApprovals from "../pages/admin/AdminApprovals.jsx";
import AdminAnalytics from "../pages/admin/AdminAnalytics.jsx";
import AdminAudit from "../pages/admin/AdminAudit.jsx";

/**
 * Route map mirrors PRD Section 2 (Information Architecture & Routing Map).
 * Each protected branch is wrapped in <RequireAuth roles={[...]}> so a
 * signed-in user of the wrong role is redirected to /unauthorized instead
 * of ever seeing controls their role can't use (PRD Section 4).
 */
export default function AppRouter() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/showcase" element={<ShowcasePage />} />
      <Route path="/verify/certificate/:certificateId" element={<CertificateVerifierPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Student */}
      <Route path="/student/home" element={<RequireAuth roles={["student"]}><StudentHome /></RequireAuth>} />
      <Route path="/student/discover" element={<RequireAuth roles={["student"]}><StudentDiscover /></RequireAuth>} />
      <Route path="/student/registrations" element={<RequireAuth roles={["student"]}><StudentRegistrations /></RequireAuth>} />
      <Route path="/student/certificates" element={<RequireAuth roles={["student"]}><StudentCertificates /></RequireAuth>} />
      <Route path="/student/notifications" element={<RequireAuth roles={["student"]}><StudentNotifications /></RequireAuth>} />
      <Route path="/student/profile" element={<RequireAuth roles={["student"]}><StudentProfile /></RequireAuth>} />

      {/* Committee Admin */}
      <Route path="/committee/dashboard" element={<RequireAuth roles={["committee_admin"]}><CommitteeDashboard /></RequireAuth>} />
      <Route path="/committee/events" element={<RequireAuth roles={["committee_admin"]}><CommitteeEvents /></RequireAuth>} />
      <Route path="/committee/events/new" element={<RequireAuth roles={["committee_admin"]}><CommitteeCreateEvent /></RequireAuth>} />
      <Route path="/committee/events/:eventId/scan" element={<RequireAuth roles={["committee_admin"]}><CommitteeScanner /></RequireAuth>} />
      <Route path="/committee/analytics" element={<RequireAuth roles={["committee_admin"]}><CommitteeAnalytics /></RequireAuth>} />

      {/* Super Admin */}
      <Route path="/admin/dashboard" element={<RequireAuth roles={["super_admin"]}><AdminDashboard /></RequireAuth>} />
      <Route path="/admin/committees" element={<RequireAuth roles={["super_admin"]}><AdminCommittees /></RequireAuth>} />
      <Route path="/admin/approvals" element={<RequireAuth roles={["super_admin"]}><AdminApprovals /></RequireAuth>} />
      <Route path="/admin/analytics" element={<RequireAuth roles={["super_admin"]}><AdminAnalytics /></RequireAuth>} />
      <Route path="/admin/audit" element={<RequireAuth roles={["super_admin"]}><AdminAudit /></RequireAuth>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
