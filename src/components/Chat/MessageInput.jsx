// src/components/Chat/MessageInput.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STEP 9 & 11: Message Input Box + Image Upload
//
// Features:
//  - Text input with Enter-to-send (Shift+Enter for newline)
//  - Image picker (hidden <input type="file">)
//  - Upload progress bar while image is uploading
//  - Client-side image validation (type + size)
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { sendTextMessage, sendImageMessage } from "../../hooks/useMessages";
import { isValidImageFile } from "../../utils/helpers";

// ── SVG icons ─────────────────────────────────────────────────────────────────
const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
  </svg>
);

const ImageIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

const MessageInput = ({ chatId }) => {
  const { currentUser } = useAuth();

  const [text, setText] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  // ── Send text message ───────────────────────────────────────────────────────
  const handleSend = async () => {
    if (!text.trim() || !chatId) return;

    try {
      await sendTextMessage(chatId, currentUser, text);
      setText(""); // Clear input after send
    } catch (err) {
      setError("Failed to send message. Please try again.");
    }
  };

  // Send on Enter, newline on Shift+Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ── Handle image file selection ─────────────────────────────────────────────
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file before uploading
    const { valid, error: validErr } = isValidImageFile(file);
    if (!valid) {
      setError(validErr);
      return;
    }

    setError("");
    setUploading(true);
    setProgress(0);

    try {
      await sendImageMessage(chatId, currentUser, file, (pct) => {
        setProgress(pct);
      });
    } catch (err) {
      setError("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
      setProgress(0);
      // Reset file input so the same file can be selected again
      e.target.value = "";
    }
  };

  return (
    <div className="message-input-area">
      {/* Error message */}
      {error && (
        <div
          className="alert alert-error"
          style={{ marginBottom: 10, fontSize: 12 }}
        >
          {error}
          <button
            onClick={() => setError("")}
            style={{
              float: "right",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "inherit",
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Upload progress bar */}
      {uploading && (
        <div
          className="upload-progress"
          style={{ marginBottom: 10, maxWidth: "100%" }}
        >
          <span>Uploading image…</span>
          <div className="upload-progress-bar">
            <div
              className="upload-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span>{progress}%</span>
        </div>
      )}

      {/* Input row */}
      <div className="message-input-row">
        {/* Image upload button */}
        <label className="image-upload-label" title="Send an image">
          <ImageIcon />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            style={{ display: "none" }}
            onChange={handleImageChange}
            disabled={uploading || !chatId}
          />
        </label>

        {/* Text input */}
        <textarea
          className="message-input"
          rows={1}
          placeholder={
            chatId
              ? "Type a message… (Enter to send)"
              : "Select a user to start chatting"
          }
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={!chatId || uploading}
        />

        {/* Send button */}
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={!text.trim() || !chatId || uploading}
          title="Send message"
        >
          <SendIcon />
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
