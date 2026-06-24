import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
 
// ⚠️  REPLACE these values with YOUR Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyAmQa7Dm9fuXvkA5mRS33r7c-3_pWSBk80",
  authDomain: "chat-app-b4ab3.firebaseapp.com",
  projectId: "chat-app-b4ab3",
  storageBucket: "chat-app-b4ab3.firebasestorage.app",
  messagingSenderId: "1045352881689",
  appId: "1:1045352881689:web:1864b27eec309808b5d488",
  measurementId: "G-NHXX4TNSNV"
};
 
// Initialize Firebase app instance
const app = initializeApp(firebaseConfig);
 
// Export individual Firebase services for use throughout the app
export const auth = getAuth(app);         // For login/signup/logout
export const db = getFirestore(app);      // For storing messages & users
export const storage = getStorage(app);   // For image uploads
 
export default app;