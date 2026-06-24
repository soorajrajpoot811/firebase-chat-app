// src/App.js
// ─────────────────────────────────────────────────────────────────────────────
// STEP 12: Routing Setup
//
// Defines three routes:
//   /            → redirects to /chat (or /login if not authenticated)
//   /login       → Login page (public only)
//   /signup      → Signup page (public only)
//   /chat        → Chat page (protected — requires auth)
//
// PublicRoute  prevents logged-in users from seeing auth pages.
// ProtectedRoute redirects unauthenticated users to /login.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute, PublicRoute } from "./components/Layout/ProtectedRoute";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import ChatPage from "./components/Chat/ChatPage";

// Import global styles
import "./styles/global.css";
import "./styles/chat.css";

const App = () => {
  return (
    // AuthProvider wraps everything so any component can call useAuth()
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Root → redirect to chat (ProtectedRoute will bounce to /login if needed) */}
          <Route path="/" element={<Navigate to="/chat" replace />} />

          {/* Public routes — redirect to /chat if already logged in */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />

          {/* Protected route — redirect to /login if NOT logged in */}
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />

          {/* Catch-all: unknown URLs → redirect to root */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;