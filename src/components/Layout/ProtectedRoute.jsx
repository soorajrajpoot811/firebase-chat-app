// src/components/Layout/ProtectedRoute.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STEP 12: Route Guards
//
// ProtectedRoute — redirects to /login if the user is NOT logged in.
// PublicRoute   — redirects to /chat if the user IS already logged in.
//
// These wrap route elements in App.js to prevent unauthorized access
// and avoid showing login/signup pages to already-authenticated users.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// ── Protected: requires authentication ────────────────────────────────────────
export const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" replace />;
};

// ── Public: only for unauthenticated users ────────────────────────────────────
export const PublicRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? <Navigate to="/chat" replace /> : children;
};
