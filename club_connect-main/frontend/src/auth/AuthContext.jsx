import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { DEMO_USERS } from "../data/mockData.js";

/**
 * Mock auth store, deliberately shaped like the PRD's real strategy
 * (Section 1.5): a short-lived access token kept only in memory here,
 * never localStorage. When you wire up the real Node/Express backend,
 * replace `login()`'s body with:
 *
 *   const { data } = await apiClient.post('/auth/login', { email, password });
 *   setUser(data.user); setAccessToken(data.accessToken);
 *
 * and add a silent `POST /auth/refresh` call on boot (an httpOnly refresh
 * cookie is set by the server, so no client code needs to touch it).
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(false);

  const login = useCallback(async (email, password) => {
    const record = DEMO_USERS[email.toLowerCase().trim()];
    if (!record || record.password !== password) {
      throw new Error("Invalid email or password.");
    }
    // Simulate network latency so loading states are visible in the demo.
    await new Promise((r) => setTimeout(r, 400));
    const nextUser = { email, ...record };
    delete nextUser.password;
    setUser(nextUser);
    setAccessToken("demo-access-token." + btoa(email));
    return nextUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setAccessToken(null);
  }, []);

  const value = useMemo(
    () => ({ user, accessToken, isBootstrapping, login, logout, isAuthenticated: !!user }),
    [user, accessToken, isBootstrapping, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
