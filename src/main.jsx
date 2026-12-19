import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css"; // sempre primeiro: os outros CSS dependem dele
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
