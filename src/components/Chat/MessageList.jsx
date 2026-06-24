// // src/components/Chat/MessageList.jsx
// // ─────────────────────────────────────────────────────────────────────────────
// // STEP 9: Message List
// //
// // Renders all messages in chronological order.
// // - Inserts date separators when the date changes between messages.
// // - Groups consecutive messages from the same sender (hides repeated avatars).
// // - Auto-scrolls to the bottom when new messages arrive.
// // ─────────────────────────────────────────────────────────────────────────────

// import React, { useEffect, useRef } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { formatDate, isDifferentDay } from "../../utils/helpers";
// import MessageItem from "./MessageItem";

// const MessageList = ({ messages, loading }) => {
//   const { currentUser } = useAuth();
//   const bottomRef = useRef(null);

//   // Auto-scroll to bottom whenever messages update
//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   if (loading) {
//     return (
//       <div
//         className="messages-area"
//         style={{ alignItems: "center", justifyContent: "center" }}
//       >
//         <div
//           className="spinner"
//           style={{ width: 24, height: 24, borderTopColor: "var(--accent)" }}
//         />
//       </div>
//     );
//   }

//   if (messages.length === 0) {
//     return (
//       <div className="messages-area empty-chat">
//         <div className="empty-chat-icon">👋</div>
//         <div className="empty-chat-title">No messages yet</div>
//         <p>Send a message to start the conversation!</p>
//       </div>
//     );
//   }

//   return (
//     <div className="messages-area">
//       {messages.map((msg, index) => {
//         const prevMsg = messages[index - 1];
//         const isSent = msg.senderId === currentUser?.uid;

//         // Show date separator when the date changes
//         const showDateSep =
//           !prevMsg || isDifferentDay(prevMsg.createdAt, msg.createdAt);

//         // Show avatar when this is the first message in a group from the same sender
//         const showAvatar =
//           !prevMsg || prevMsg.senderId !== msg.senderId || showDateSep;

//         return (
//           <React.Fragment key={msg.id}>
//             {showDateSep && (
//               <div className="date-separator">{formatDate(msg.createdAt)}</div>
//             )}
//             <MessageItem
//               message={msg}
//               isSent={isSent}
//               showAvatar={showAvatar}
//             />
//           </React.Fragment>
//         );
//       })}

//       {/* Invisible anchor element — we scroll here on new messages */}
//       <div ref={bottomRef} />
//     </div>
//   );
// };

// export default MessageList;

// src/components/Chat/MessageList.jsx

import React, { useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { formatDate, isDifferentDay } from "../../utils/helpers";
import MessageItem from "./MessageItem";

const MessageList = ({ messages, loading, chatId }) => {
  // ← ADD chatId prop
  const { currentUser } = useAuth();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (loading) {
    return (
      <div
        className="messages-area"
        style={{ alignItems: "center", justifyContent: "center" }}
      >
        <div
          className="spinner"
          style={{ width: 24, height: 24, borderTopColor: "var(--accent)" }}
        />
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="messages-area empty-chat">
        <div className="empty-chat-icon">👋</div>
        <div className="empty-chat-title">No messages yet</div>
        <p>Send a message to start the conversation!</p>
      </div>
    );
  }

  return (
    <div className="messages-area">
      {messages.map((msg, index) => {
        const prevMsg = messages[index - 1];
        const isSent = msg.senderId === currentUser?.uid;
        const showDateSep =
          !prevMsg || isDifferentDay(prevMsg.createdAt, msg.createdAt);
        const showAvatar =
          !prevMsg || prevMsg.senderId !== msg.senderId || showDateSep;

        return (
          <React.Fragment key={msg.id}>
            {showDateSep && (
              <div className="date-separator">{formatDate(msg.createdAt)}</div>
            )}
            <MessageItem
              message={msg}
              isSent={isSent}
              showAvatar={showAvatar}
              chatId={chatId} // ← PASS chatId down
            />
          </React.Fragment>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageList;
