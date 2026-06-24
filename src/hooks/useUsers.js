// src/hooks/useUsers.js
// ─────────────────────────────────────────────────────────────────────────────
// STEP 10: Online/Offline Status + User List
//
// Subscribes to the /users collection in real-time.
// Each user document has an `online` boolean field that is updated
// on login (true) and logout (false) by useFirebaseAuth.js.
//
// Also provides a utility to generate a consistent chatId for
// any two users (sorted UIDs joined with "_").
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";

// ── READ: Subscribe to all users ──────────────────────────────────────────────
export const useUsers = (currentUserId) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("displayName", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allUsers = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((u) => u.uid !== currentUserId); // Exclude the logged-in user

      setUsers(allUsers);
      setLoading(false);
    });

    return unsubscribe;
  }, [currentUserId]);

  return { users, loading };
};

// ── UTILITY: Generate a deterministic chat room ID for two users ──────────────
// Sorting UIDs ensures user A→B and user B→A map to the same chat room.
export const getChatId = (uid1, uid2) => {
  return [uid1, uid2].sort().join("_");
};