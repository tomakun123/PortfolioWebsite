import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import ContactFooter from "./ContactFooter";
import ScrollToTop from "./ScrollToTop";

// White page frame for the redesigned pages. Pages render in <Outlet />.
export default function SiteLayout() {
  return (
    <div data-theme="light" className="min-h-screen bg-white font-instrument text-coal antialiased">
      {/* First Tab stop: lets keyboard users jump past the nav */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-cobalt focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <ScrollToTop />
      <SiteHeader />

      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>

      <ContactFooter />
    </div>
  );
}
