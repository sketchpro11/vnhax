
"use client";

import { useEffect, useState } from "react";

export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);

    // Set the initial state
    setMatches(mediaQuery.matches);

    // Add the listener
    mediaQuery.addEventListener("change", handler);

    // Clean up the listener
    return () => mediaQuery.removeEventListener("change", handler);
  }, [query]);

  return matches;
};
