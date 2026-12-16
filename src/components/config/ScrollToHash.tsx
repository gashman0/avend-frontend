
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const targetId = decodeURIComponent(location.hash.slice(1));

    let attempts = 0;
    let frameId = 0;

    const scrollToTarget = () => {
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }

      if (attempts < 20) {
        attempts += 1;
        frameId = requestAnimationFrame(scrollToTarget);
      }
    };

    frameId = requestAnimationFrame(scrollToTarget);

    return () => cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  return null;
}
