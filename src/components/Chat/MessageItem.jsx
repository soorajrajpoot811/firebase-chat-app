// // src/components/Chat/MessageItem.jsx
// // ─────────────────────────────────────────────────────────────────────────────
// // STEP 9: Individual message bubble
// //
// // Renders a text or image message.
// // "sent" messages (from the current user) appear on the right.
// // "received" messages appear on the left.
// // Image messages can be clicked to open in a lightbox.
// // ─────────────────────────────────────────────────────────────────────────────

// import React, { useState } from "react";
// import { formatTime } from "../../utils/helpers";
// import Avatar from "./Avatar";

// // Simple lightbox overlay for full-size image viewing
// const Lightbox = ({ src, onClose }) => (
//   <div className="lightbox-overlay" onClick={onClose}>
//     <button className="lightbox-close" onClick={onClose}>
//       ✕
//     </button>
//     <img
//       className="lightbox-img"
//       src={src}
//       alt="Full size"
//       onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
//     />
//   </div>
// );

// const MessageItem = ({ message, isSent, showAvatar, senderUser }) => {
//   const [lightboxSrc, setLightboxSrc] = useState(null);

//   return (
//     <>
//       <div className={`message-row ${isSent ? "sent" : "received"}`}>
//         {/* Show avatar for received messages only */}
//         {!isSent &&
//           (showAvatar ? (
//             <Avatar
//               user={
//                 senderUser || {
//                   displayName: message.senderName,
//                   uid: message.senderId,
//                 }
//               }
//               size="sm"
//             />
//           ) : (
//             <div style={{ width: 28, flexShrink: 0 }} />
//           )) // Spacer to align consecutive messages
//         }

//         <div>
//           {/* Show sender name for received messages (first in a group) */}
//           {!isSent && showAvatar && (
//             <div className="message-sender-name">{message.senderName}</div>
//           )}

//           <div className="message-bubble">
//             {message.type === "image" ? (
//               // Image message
//               <img
//                 className="message-image"
//                 src={message.imageURL}
//                 alt="Shared"
//                 onClick={() => setLightboxSrc(message.imageURL)}
//                 loading="lazy"
//               />
//             ) : (
//               // Text message
//               message.text
//             )}
//           </div>

//           {/* Timestamp */}
//           <div className="message-time">{formatTime(message.createdAt)}</div>
//         </div>
//       </div>

//       {/* Lightbox portal */}
//       {lightboxSrc && (
//         <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
//       )}
//     </>
//   );
// };

// export default MessageItem;

// src/components/Chat/MessageItem.jsx

import React, { useState, useEffect, useRef } from "react";
import { formatTime } from "../../utils/helpers";
import { markMessageSeen } from "../../hooks/useMessages";
import Avatar from "./Avatar";

// Lightbox for full-size image viewing
const Lightbox = ({ src, onClose }) => (
  <div className="lightbox-overlay" onClick={onClose}>
    <button className="lightbox-close" onClick={onClose}>
      ✕
    </button>
    <img
      className="lightbox-img"
      src={src}
      alt="Full size"
      onClick={(e) => e.stopPropagation()}
    />
  </div>
);

const MessageItem = ({ message, isSent, showAvatar, chatId }) => {
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const msgRef = useRef(null);

  // ── Intersection Observer: mark as seen when scrolled into view ──────────
  useEffect(() => {
    // Only mark received messages that are still unseen
    if (isSent || message.seen) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Message is visible — mark it seen in Firestore
            markMessageSeen(chatId, message.id);
            observer.disconnect(); // Stop observing once seen
          }
        });
      },
      { threshold: 0.8 }, // 80% of the message must be visible
    );

    if (msgRef.current) observer.observe(msgRef.current);
    return () => observer.disconnect();
  }, [message.id, message.seen, isSent, chatId]);

  return (
    <>
      <div
        ref={msgRef}
        className={`message-row ${isSent ? "sent" : "received"}`}
      >
        {/* Avatar for received messages */}
        {!isSent &&
          (showAvatar ? (
            <Avatar
              user={{ displayName: message.senderName, uid: message.senderId }}
              size="sm"
            />
          ) : (
            <div style={{ width: 28, flexShrink: 0 }} />
          ))}

        <div>
          {/* Sender name for received messages */}
          {!isSent && showAvatar && (
            <div className="message-sender-name">{message.senderName}</div>
          )}

          {/* ── Message bubble with seen highlight ── */}
          <div
            className="message-bubble"
            style={
              // Green highlight for unseen received messages
              !isSent && !message.seen
                ? {
                    background: "rgba(63, 185, 80, 0.15)",
                    borderColor: "rgba(63, 185, 80, 0.4)",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    transition: "background 0.6s ease, border-color 0.6s ease",
                  }
                : { transition: "background 0.6s ease, border-color 0.6s ease" }
            }
          >
            {message.type === "image" ? (
              <img
                className="message-image"
                src={message.imageURL}
                alt="Shared"
                onClick={() => setLightboxSrc(message.imageURL)}
                loading="lazy"
              />
            ) : (
              message.text
            )}
          </div>

          {/* Timestamp + seen tick for sent messages */}
          <div
            className="message-time"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            {formatTime(message.createdAt)}
            {/* Show double tick for sent messages */}
            {isSent && (
              <span
                title={message.seen ? "Seen" : "Delivered"}
                style={{
                  fontSize: 12,
                  color: message.seen ? "#3fb950" : "var(--text-muted)",
                  transition: "color 0.4s ease",
                  fontWeight: 600,
                }}
              >
                {message.seen ? " ✓✓" : " ✓"}
              </span>
            )}
          </div>
        </div>
      </div>

      {lightboxSrc && (
        <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
      )}
    </>
  );
};

export default MessageItem;
