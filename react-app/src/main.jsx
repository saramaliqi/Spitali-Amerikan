import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// I njëjti CSS si faqet HTML, pa kopje.
import "../../css/style.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
