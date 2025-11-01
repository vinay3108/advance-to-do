"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const hasMountedRef = useRef(false);
  const [value, setValue] = useState(initialValue);

  // On mount, read from localStorage once (client only). This keeps SSR and
  // first client render identical to avoid hydration mismatches.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) setValue(JSON.parse(item));
    } catch {
      // ignore read errors
    } finally {
      hasMountedRef.current = true;
    }
  }, [key]);

  // After mount, persist changes to localStorage
  useEffect(() => {
    if (!hasMountedRef.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors
    }
  }, [key, value]);

  const update = useCallback((updater) => {
    setValue((prev) => (typeof updater === "function" ? updater(prev) : updater));
  }, []);

  return [value, update];
}


