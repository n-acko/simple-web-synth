import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import Header from "./components/Header";
import SynthPage from "./pages/SynthPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <SynthPage />
  </StrictMode>
);
