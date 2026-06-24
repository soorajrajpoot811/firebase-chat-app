// src/components/Chat/UserList.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STEP 9 & 10: Left Sidebar — User List with Online Status
//
// Shows all registered users except the current user.
// Users with `online: true` in Firestore are highlighted.
// Clicking a user opens a direct message chat with them.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useUsers } from "../../hooks/useUsers";
import { logOut } from "../../hooks/useFirebaseAuth";
import Avatar from "./Avatar";

// SVG icons (inline, no external dep)
const LogoutIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const UserList = ({ selectedUserId, onSelectUser }) => {
  const { currentUser } = useAuth();
  const { users, loading } = useUsers(currentUser?.uid);

  const handleLogout = async () => {
    try {
      await logOut(currentUser?.uid);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="sidebar">
      {/* ── Header ── */}
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">💬</div>
          <span className="sidebar-brand-name">Flare Chat</span>
        </div>

        {/* Current user strip */}
        <div className="sidebar-me">
          <Avatar user={currentUser} size="sm" />
          <div className="sidebar-me-info">
            <div className="sidebar-me-name">{currentUser?.displayName}</div>
            <div className="sidebar-me-status">Online</div>
          </div>
          <button
            className="sidebar-logout"
            onClick={handleLogout}
            title="Sign out"
          >
            <LogoutIcon />
          </button>
        </div>
      </div>

      {/* ── User List ── */}
      <div className="sidebar-section-label">Direct Messages</div>

      <div className="user-list">
        {loading ? (
          <div style={{ padding: "16px", textAlign: "center" }}>
            <div
              className="spinner"
              style={{ margin: "0 auto", borderTopColor: "var(--accent)" }}
            />
          </div>
        ) : users.length === 0 ? (
          <div
            style={{
              padding: "16px",
              color: "var(--text-muted)",
              fontSize: "13px",
              textAlign: "center",
            }}
          >
            No other users yet
          </div>
        ) : (
          users.map((user) => (
            <div
              key={user.uid}
              className={`user-item ${selectedUserId === user.uid ? "active" : ""}`}
              onClick={() => onSelectUser(user)}
            >
              <Avatar user={user} showOnline />
              <div className="user-info">
                <div className="user-name">{user.displayName}</div>
                <div
                  className={`user-status-text ${user.online ? "online" : ""}`}
                >
                  {user.online ? "● Online" : "Offline"}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserList;
