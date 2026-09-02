import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@uiastra/react";
import { App } from "./App";
import "./shell.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="light" defaultAccent="green">
      <App />
    </ThemeProvider>
  </StrictMode>,
);
