import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Old links looked like medsensei.co/#/signup. Send them to the clean URL.
if (window.location.hash.startsWith("#/")) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  window.history.replaceState(null, "", base + window.location.hash.slice(1));
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
