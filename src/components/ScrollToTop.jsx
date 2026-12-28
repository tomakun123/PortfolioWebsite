import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// On navigation: scroll to the #hash target if there is one, otherwise to the top.
// Focus moves with it, so the next Tab press continues from that section.
export default function ScrollToTop() {
  // key changes on every click, so choosing the same section twice still scrolls
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        el.focus({ preventScroll: true });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}
