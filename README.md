# 💬 Flare Chat — Real-Time Firebase Chat App

A full-stack real-time chat application built with **React** and **Firebase**.

---

## ✨ Features

| Feature                       | Technology                           |
| ----------------------------- | ------------------------------------ |
| Email/Password Authentication | Firebase Auth                        |
| Real-time messaging           | Firestore `onSnapshot`               |
| Image sharing (up to 5 MB)    | Firebase Storage                     |
| Online / Offline status       | Firestore user document              |
| Direct messages between users | Firestore `/chats/{chatId}/messages` |
| Responsive sidebar + chat UI  | Custom CSS (no component library)    |
| Route protection              | React Router v6 + Context API        |

---

## 📁 Folder Structure

```
firebase-chat-app/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── firebase/
│   │   └── config.js           # ⚠️  Firebase project config (edit this)
│   ├── context/
│   │   └── AuthContext.js      # Global auth state via React Context
│   ├── hooks/
│   │   ├── useFirebaseAuth.js  # signUp / logIn / logOut + status
│   │   ├── useMessages.js      # Real-time messages + image upload
│   │   └── useUsers.js         # Real-time user list + online status
│   ├── utils/
│   │   └── helpers.js          # Formatting, validation utilities
│   ├── styles/
│   │   ├── global.css          # Auth pages + base styles
│   │   └── chat.css            # Chat layout + components
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── Layout/
│   │   │   └── ProtectedRoute.jsx
│   │   └── Chat/
│   │       ├── Avatar.jsx
│   │       ├── ChatPage.jsx    # Top-level chat page
│   │       ├── ChatPanel.jsx   # Header + MessageList + MessageInput
│   │       ├── MessageInput.jsx
│   │       ├── MessageItem.jsx
│   │       ├── MessageList.jsx
│   │       └── UserList.jsx
│   ├── App.js                  # Routes
│   └── index.js                # ReactDOM entry
├── firestore.rules             # Firestore security rules
├── storage.rules               # Storage security rules
└── package.json
```

---

## 🚀 Setup Guide (Step by Step)

### Step 1 — Clone & Install

```bash
# Navigate into the project folder
cd firebase-chat-app

# Install all dependencies
npm install
```

---

### Step 2 — Create a Firebase Project

1. Go to [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Click **"Add project"** → give it a name → continue through the wizard
3. In the project dashboard, click the **`</>`** (Web) icon to register a web app
4. Copy the `firebaseConfig` object shown

---

### Step 3 — Configure Firebase in the App

Open `src/firebase/config.js` and **replace** the placeholder values:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

---

### Step 4 — Enable Firebase Services

In the Firebase Console, enable these three services:

#### 🔐 Authentication

- Go to **Authentication → Sign-in method**
- Enable **Email/Password** provider → Save

#### 🗄️ Firestore Database

- Go to **Firestore Database → Create database**
- Choose **"Start in test mode"** (we'll add rules later)
- Select a region → Done

#### 📦 Storage

- Go to **Storage → Get started**
- Choose **"Start in test mode"** → Next → Done

---

### Step 5 — Deploy Security Rules (Recommended)

**Option A — Firebase Console (easier)**

Firestore rules:

- Go to **Firestore → Rules** tab → paste contents of `firestore.rules` → Publish

Storage rules:

- Go to **Storage → Rules** tab → paste contents of `storage.rules` → Publish

**Option B — Firebase CLI**

```bash
npm install -g firebase-tools
firebase login
firebase init        # select Firestore + Storage
firebase deploy --only firestore:rules,storage:rules
```

---

### Step 6 — Run the App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing the App

1. Open the app in **two separate browser windows** (or use Incognito for the second)
2. **Sign up** with two different email addresses
3. In each window, click the other user in the sidebar
4. Start typing — messages appear **instantly** in both windows
5. Click the 🖼️ image icon to send an image — watch the progress bar fill
6. Close one window — the user's status switches to **Offline** in the other

---

## 🗄️ Firestore Data Structure

```
/users/{uid}
  - uid: string
  - email: string
  - displayName: string
  - photoURL: string | null
  - online: boolean
  - lastSeen: Timestamp
  - createdAt: Timestamp

/chats/{uid1_uid2}/messages/{messageId}
  - type: "text" | "image"
  - text?: string
  - imageURL?: string
  - senderId: string
  - senderName: string
  - createdAt: Timestamp
```

> `chatId` is always `[uid1, uid2].sort().join("_")` — guaranteeing both
> users map to the same document regardless of who initiated the chat.

---

## 🛠️ Extending the App

| Feature               | How to add                                               |
| --------------------- | -------------------------------------------------------- |
| Group chats           | Create `/groups/{groupId}` collection with members array |
| Read receipts         | Add `readBy: []` array to each message document          |
| Push notifications    | Firebase Cloud Messaging (FCM)                           |
| User profile pictures | Upload to Storage, update `photoURL` in Firestore        |
| Message reactions     | Add `reactions: {}` map to message documents             |
| Typing indicators     | Write/delete a `typing/{uid}` document while user types  |

---

## 📦 Dependencies

```
react               ^18.2.0
react-dom           ^18.2.0
react-router-dom    ^6.22.0
firebase            ^10.8.0
uuid                ^9.0.0
```

---

## 📄 License

MIT — free to use, modify, and distribute.
