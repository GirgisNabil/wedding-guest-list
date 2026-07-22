import React from "react";
import ReactDOM from "react-dom/client";
import { DirectionProvider } from "@radix-ui/react-direction";
import App from "@/App";
import "@/index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    {/* Makes all Radix/shadcn primitives direction-aware (RTL) */}
    <DirectionProvider dir="rtl">
      <App />
    </DirectionProvider>
  </React.StrictMode>
);
