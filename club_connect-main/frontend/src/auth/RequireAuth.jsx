import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";

/**
 * Route guard mirroring Section 4 of the PRD: unauthenticated users are
 * bounced to /login, and users whose role isn't in `roles` are bounced to
 * /unauthorized rather than seeing controls their role can't use.
 */
export default function RequireAuth({ roles, children }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
}
