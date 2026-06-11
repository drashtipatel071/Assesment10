import React from "react";
import ReactDOM from "react-dom/client"; // ✅ React 18 uses this
import App from "./App";

// Make sure your public/index.html has <div id="root"></div>
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);