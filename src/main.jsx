
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

// Remove the static prerendered title.
// React Helmet will manage the title after mounting.
document.head.querySelectorAll("title").forEach((title) => {
  title.remove();
});

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </StrictMode>
  </BrowserRouter>
);
