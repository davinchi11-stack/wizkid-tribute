import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/syne/latin-400.css";
import "@fontsource/syne/latin-800.css";
import "@fontsource-variable/bodoni-moda/opsz-italic.css";
import "lenis/dist/lenis.css";
import "./styles/globals.scss";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
