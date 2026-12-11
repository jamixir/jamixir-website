import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// react-router does not scroll to #anchors by itself
export const useScrollToHash = () => {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  }, [hash, pathname]);
};
