// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter><ErrorBoundary>
      <React.Suspense fallback={<div style={{padding:16}}>Loading UI…</div>}>
        <App />
      </React.Suspense>
    </ErrorBoundary></BrowserRouter>
  </React.StrictMode>
);
