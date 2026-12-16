
import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    // Preserve browser Back/Forward navigation.
    if (navigationType === "POP") return;

    // Allow hash navigation to scroll to its intended section.
    if (hash) return;

    // Start new pages at the top.
    window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollToTop;
