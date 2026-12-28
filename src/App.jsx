import { useState } from "react";
import { Outlet, Route, Routes } from "react-router-dom";

import Header from "./components/Header";
import Toast from "./components/Toast";
import ScrollToTop from "./components/ScrollToTop";
import Haze from "./components/Haze";
import Footer from "./components/Footer";
import SiteLayout from "./components/SiteLayout";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import ProjectsPage from "./pages/ProjectsPage";
import NotFoundPage from "./pages/NotFoundPage";

// Old dark page frame, still used by Work and Projects: header, toast, footer. Pages render in <Outlet />.
function Layout() {
  const [toast, setToast] = useState("");

  // Copy to Clipboard
  function showToast(msg) {
  setToast(msg);
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => setToast(""), 1500);
  }

  return (
    <div className="relative isolate min-h-screen bg-ink font-sans text-zinc-200 antialiased">

      {/* Background glow */}
      <Haze />

      {/* Render toast */}
      <Toast message={toast} />

      <ScrollToTop />

      {/* Header */}
      <Header />

      <div className="mx-auto max-w-5xl px-5 py-12">

        <main>
          <Outlet context={{ showToast }} />
        </main>

        <Footer showToast={showToast} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
      </Route>
      <Route element={<Layout />}>
        <Route path="work" element={<WorkPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
