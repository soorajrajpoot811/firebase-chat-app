// src/context/AuthContext.js
// ─────────────────────────────────────────────────────────────────────────────
// STEP 6: Global Authentication Context
//
// This file creates a React Context that holds the currently logged-in user.
// Any component in the app can call useAuth() to read the current user
// without needing to pass props down manually (no "prop drilling").
// ─────────────────────────────────────────────────────────────────────────────

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";

// 1. Create the context object
const AuthContext = createContext(null);

// 2. Custom hook — components call useAuth() instead of useContext(AuthContext)
export const useAuth = () => useContext(AuthContext);

// 3. Provider component — wraps the whole app in index.js
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // Prevents flash of wrong page

  useEffect(() => {
    // onAuthStateChanged fires whenever the user logs in or out.
    // Firebase persists auth state across page refreshes automatically.
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    // Cleanup: stop listening when the component unmounts
    return unsubscribe;
  }, []);

  const value = { currentUser };

  // Don't render children until Firebase has checked auth state
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};