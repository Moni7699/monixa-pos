import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

const rootElement = document.getElementById("root");

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);

  root.render(
    <div style={{ color: "#f5c66b", padding: "30px", background: "#080f1c" }}>
      Loading MONIXA...
    </div>
  );

  import("./App")
    .then(({ default: App }) => {
      root.render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      );
    })
    .catch((error) => {
      root.render(
        <div style={{ background: "#080f1c", color: "#ff7777", padding: "25px", minHeight: "100vh" }}>
          <h2>MONIXA Loading Error</h2>
          <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
            {error instanceof Error ? error.message : String(error)}
          </pre>
        </div>
      );
    });
}
