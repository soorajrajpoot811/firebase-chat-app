// src/components/Chat/Avatar.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Reusable avatar with initials fallback and optional online dot.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { getInitials, getAvatarColor } from "../../utils/helpers";

const Avatar = ({ user, size = "", showOnline = false }) => {
  const initials = getInitials(user?.displayName || user?.email || "?");
  const bgColor = getAvatarColor(user?.uid || user?.displayName || "");

  return (
    <div
      className={`avatar ${size ? `avatar-${size}` : ""}`}
      style={{ background: bgColor }}
      title={user?.displayName}
    >
      {user?.photoURL ? (
        <img src={user.photoURL} alt={user.displayName} />
      ) : (
        initials
      )}
      {/* Online indicator dot */}
      {showOnline && user?.online && <span className="avatar-online-dot" />}
    </div>
  );
};

export default Avatar;
