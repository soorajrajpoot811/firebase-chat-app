// src/hooks/useFirebaseAuth.js

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../firebase/config";

// ── SIGN UP ──────────────────────────────────────────────────────────────────
export const signUp = async (email, password, displayName) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  await updateProfile(user, { displayName });

  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email,
    displayName,
    photoURL: null,
    online: true,
    lastSeen: serverTimestamp(),
    createdAt: serverTimestamp(),
  });

  return user;
};

// ── LOG IN ────────────────────────────────────────────────────────────────────
export const logIn = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // setDoc with merge:true safely creates OR updates the document
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || email.split("@")[0],
    photoURL: user.photoURL || null,
    online: true,
    lastSeen: serverTimestamp(),
  }, { merge: true });

  return user;
};

// ── LOG OUT ───────────────────────────────────────────────────────────────────
export const logOut = async (uid) => {
  if (uid) {
    await updateDoc(doc(db, "users", uid), {
      online: false,
      lastSeen: serverTimestamp(),
    });
  }
  await signOut(auth);
};