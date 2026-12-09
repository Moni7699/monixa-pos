import React from "react";
import ReactDOM from "react-dom/client";

const root = document.getElementById("root");

if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <div
        style={{
          minHeight: "100vh",
          background: "#080f1c",
          color: "#f5c66b",
          display: "grid",
          placeItems: "center",
          fontFamily: "Arial",
          fontSize: "24px"
        }}
      >
        MONIXA React Working!
      </div>
    </React.StrictMode>
  );
}
