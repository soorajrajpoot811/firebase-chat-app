// src/index.js
// ─────────────────────────────────────────────────────────────────────────────
// STEP 1 & 2: React App Entry Point
//
// This is the first file executed by React.
// It mounts the <App /> component into the <div id="root"> in public/index.html.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);