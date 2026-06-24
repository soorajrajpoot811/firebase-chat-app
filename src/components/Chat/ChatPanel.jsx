// // src/components/Chat/ChatPanel.jsx
// // ─────────────────────────────────────────────────────────────────────────────
// // STEP 9: Chat Panel — Header + Messages + Input
// //
// // Composes the three chat sub-components:
// //   1. ChatHeader  — shows the selected user's name and online status
// //   2. MessageList — scrollable list of messages (real-time via onSnapshot)
// //   3. MessageInput — text + image input box
// //
// // chatId is generated from the two users' UIDs (sorted, joined with "_").
// // ─────────────────────────────────────────────────────────────────────────────

// import React from "react";
// import { useMessages } from "../../hooks/useMessages";
// import { getChatId } from "../../hooks/useUsers";
// import { useAuth } from "../../context/AuthContext";
// import MessageList from "./MessageList";
// import MessageInput from "./MessageInput";
// import Avatar from "./Avatar";

// // ── Chat Header ───────────────────────────────────────────────────────────────
// const ChatHeader = ({ user }) => (
//   <div className="chat-header">
//     <Avatar user={user} showOnline />
//     <div className="chat-header-info">
//       <div className="chat-header-name">{user.displayName}</div>
//       <div className={`chat-header-status ${user.online ? "online" : ""}`}>
//         {user.online ? "● Online" : "Offline"}
//       </div>
//     </div>
//   </div>
// );

// // ── Main Chat Panel ───────────────────────────────────────────────────────────
// const ChatPanel = ({ selectedUser }) => {
//   const { currentUser } = useAuth();

//   // Derive a consistent chatId for this pair of users
//   const chatId = selectedUser
//     ? getChatId(currentUser.uid, selectedUser.uid)
//     : null;

//   // Subscribe to messages in real-time
//   const { messages, loading } = useMessages(chatId);

//   // No user selected — show placeholder
//   if (!selectedUser) {
//     return (
//       <div className="no-chat-selected">
//         <div className="no-chat-selected-icon">💬</div>
//         <div className="no-chat-selected-title">Flare Chat</div>
//         <div className="no-chat-selected-sub">
//           Select a user from the sidebar to start messaging
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="chat-panel">
//       <ChatHeader user={selectedUser} />
//       <MessageList messages={messages} loading={loading} />
//       <MessageInput chatId={chatId} />
//     </div>
//   );
// };

// export default ChatPanel;

// src/components/Chat/ChatPanel.jsx

import React from "react";
import { useMessages } from "../../hooks/useMessages";
import { getChatId } from "../../hooks/useUsers";
import { useAuth } from "../../context/AuthContext";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import Avatar from "./Avatar";

const ChatHeader = ({ user }) => (
  <div className="chat-header">
    <Avatar user={user} showOnline />
    <div className="chat-header-info">
      <div className="chat-header-name">{user.displayName}</div>
      <div className={`chat-header-status ${user.online ? "online" : ""}`}>
        {user.online ? "● Online" : "Offline"}
      </div>
    </div>
  </div>
);

const ChatPanel = ({ selectedUser }) => {
  const { currentUser } = useAuth();

  const chatId = selectedUser
    ? getChatId(currentUser.uid, selectedUser.uid)
    : null;

  const { messages, loading } = useMessages(chatId);

  if (!selectedUser) {
    return (
      <div className="no-chat-selected">
        <div className="no-chat-selected-icon">💬</div>
        <div className="no-chat-selected-title">Flare Chat</div>
        <div className="no-chat-selected-sub">
          Select a user from the sidebar to start messaging
        </div>
      </div>
    );
  }

  return (
    <div className="chat-panel">
      <ChatHeader user={selectedUser} />
      <MessageList
        messages={messages}
        loading={loading}
        chatId={chatId} // ← PASS chatId here
      />
      <MessageInput chatId={chatId} />
    </div>
  );
};

export default ChatPanel;
