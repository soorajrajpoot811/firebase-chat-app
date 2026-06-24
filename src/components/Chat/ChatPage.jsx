// src/components/Chat/ChatPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STEP 9: Main Chat Page
//
// The top-level page component for the chat interface.
// Holds the selected user in state and passes it to both
// UserList (for highlighting) and ChatPanel (for messaging).
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import UserList from "./UserList";
import ChatPanel from "./ChatPanel";

const ChatPage = () => {
  const { currentUser } = useAuth();
  const [selectedUser, setSelectedUser] = useState(null);

  // ── Mark user online when they open the chat tab ────────────────────────────
  useEffect(() => {
    if (!currentUser?.uid) return;

    const userRef = doc(db, "users", currentUser.uid);

    // Mark online immediately
    updateDoc(userRef, { online: true, lastSeen: serverTimestamp() });

    // Mark offline when the browser tab is closed / page is unloaded
    const handleUnload = () => {
      // navigator.sendBeacon is more reliable than fetch on page unload,
      // but Firestore doesn't support it. We do a best-effort update here.
      updateDoc(userRef, { online: false, lastSeen: serverTimestamp() });
    };

    window.addEventListener("beforeunload", handleUnload);
    return () => window.removeEventListener("beforeunload", handleUnload);
  }, [currentUser]);

  return (
    <div className="chat-app">
      {/* Left sidebar — user list */}
      <UserList
        selectedUserId={selectedUser?.uid}
        onSelectUser={setSelectedUser}
      />

      {/* Right panel — messages */}
      <ChatPanel selectedUser={selectedUser} />
    </div>
  );
};

export default ChatPage;
