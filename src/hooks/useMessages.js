// // src/hooks/useMessages.js

// import { useState, useEffect } from "react";
// import {
//   collection,
//   query,
//   orderBy,
//   onSnapshot,
//   addDoc,
//   setDoc,
//   doc,
//   serverTimestamp,
// } from "firebase/firestore";
// import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
// import { db, storage } from "../firebase/config";
// import { v4 as uuidv4 } from "uuid";

// // ── Helper: ensure the parent /chats/{chatId} document exists ─────────────────
// // Firestore requires a parent document to exist before writing to a subcollection.
// const ensureChatExists = async (chatId) => {
//   await setDoc(doc(db, "chats", chatId), {
//     createdAt: serverTimestamp(),
//   }, { merge: true }); // merge:true so we never overwrite an existing chat
// };

// // ── READ: Subscribe to messages in a chat room ────────────────────────────────
// export const useMessages = (chatId) => {
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!chatId) return;

//     // Reset messages when switching chats
//     setMessages([]);
//     setLoading(true);

//     const messagesRef = collection(db, "chats", chatId, "messages");
//     const q = query(messagesRef, orderBy("createdAt", "asc"));

//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const msgs = snapshot.docs.map((docSnap) => ({
//         id: docSnap.id,
//         ...docSnap.data(),
//         createdAt: docSnap.data().createdAt?.toDate(),
//       }));
//       setMessages(msgs);
//       setLoading(false);
//     }, (error) => {
//       // Handle permission errors gracefully instead of crashing
//       console.error("Messages listener error:", error);
//       setLoading(false);
//     });

//     return unsubscribe;
//   }, [chatId]);

//   return { messages, loading };
// };

// // ── WRITE: Send a text message ────────────────────────────────────────────────
// export const sendTextMessage = async (chatId, sender, text) => {
//   if (!text.trim()) return;

//   // Ensure parent chat document exists first
//   await ensureChatExists(chatId);

//   const messagesRef = collection(db, "chats", chatId, "messages");
//   await addDoc(messagesRef, {
//     type: "text",
//     text: text.trim(),
//     senderId: sender.uid,
//     senderName: sender.displayName,
//     createdAt: serverTimestamp(),
//   });
// };

// // ── WRITE: Upload image then save message ─────────────────────────────────────
// export const sendImageMessage = async (chatId, sender, file, onProgress) => {
//   const fileId = uuidv4();
//   const storageRef = ref(storage, `chat-images/${chatId}/${fileId}_${file.name}`);

//   // Ensure parent chat document exists first
//   await ensureChatExists(chatId);

//   return new Promise((resolve, reject) => {
//     const uploadTask = uploadBytesResumable(storageRef, file);

//     uploadTask.on(
//       "state_changed",
//       (snapshot) => {
//         const progress = Math.round(
//           (snapshot.bytesTransferred / snapshot.totalBytes) * 100
//         );
//         if (onProgress) onProgress(progress);
//       },
//       (error) => reject(error),
//       async () => {
//         const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

//         const messagesRef = collection(db, "chats", chatId, "messages");
//         await addDoc(messagesRef, {
//           type: "image",
//           imageURL: downloadURL,
//           senderId: sender.uid,
//           senderName: sender.displayName,
//           createdAt: serverTimestamp(),
//         });

//         resolve(downloadURL);
//       }
//     );
//   });
// };






// src/hooks/useMessages.js

import { useState, useEffect } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  setDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase/config";
import { v4 as uuidv4 } from "uuid";

// ── Helper: ensure the parent /chats/{chatId} document exists ─────────────────
const ensureChatExists = async (chatId) => {
  await setDoc(doc(db, "chats", chatId), {
    createdAt: serverTimestamp(),
  }, { merge: true });
};

// ── READ: Subscribe to messages in a chat room ────────────────────────────────
export const useMessages = (chatId) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!chatId) return;

    setMessages([]);
    setLoading(true);

    const messagesRef = collection(db, "chats", chatId, "messages");
    const q = query(messagesRef, orderBy("createdAt", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
        createdAt: docSnap.data().createdAt?.toDate(),
      }));
      setMessages(msgs);
      setLoading(false);
    }, (error) => {
      console.error("Messages listener error:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, [chatId]);

  return { messages, loading };
};

// ── WRITE: Send a text message ────────────────────────────────────────────────
export const sendTextMessage = async (chatId, sender, text) => {
  if (!text.trim()) return;

  await ensureChatExists(chatId);

  const messagesRef = collection(db, "chats", chatId, "messages");
  await addDoc(messagesRef, {
    type: "text",
    text: text.trim(),
    senderId: sender.uid,
    // Fix: use displayName from auth profile, fallback to email prefix
    senderName: sender.displayName || sender.email?.split("@")[0] || "User",
    seen: false,        // ← NEW: every message starts as unseen
    createdAt: serverTimestamp(),
  });
};

// ── WRITE: Mark a message as seen ────────────────────────────────────────────
export const markMessageSeen = async (chatId, messageId) => {
  const msgRef = doc(db, "chats", chatId, "messages", messageId);
  await updateDoc(msgRef, { seen: true });
};

// ── WRITE: Upload image then save message ─────────────────────────────────────
export const sendImageMessage = async (chatId, sender, file, onProgress) => {
  const fileId = uuidv4();
  const storageRef = ref(storage, `chat-images/${chatId}/${fileId}_${file.name}`);

  await ensureChatExists(chatId);

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        if (onProgress) onProgress(progress);
      },
      (error) => reject(error),
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

        const messagesRef = collection(db, "chats", chatId, "messages");
        await addDoc(messagesRef, {
          type: "image",
          imageURL: downloadURL,
          senderId: sender.uid,
          senderName: sender.displayName || sender.email?.split("@")[0] || "User",
          seen: false,  // ← NEW
          createdAt: serverTimestamp(),
        });

        resolve(downloadURL);
      }
    );
  });
};