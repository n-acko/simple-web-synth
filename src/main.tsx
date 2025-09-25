import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Route, Routes, BrowserRouter } from "react-router";
import "./index.css";

import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import WebGLPage from "./pages/WebGLPage";
import SynthPage from "./pages/SynthPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Header />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="webgl" element={<WebGLPage />} />
          <Route path="synth" element={<SynthPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
