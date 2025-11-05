"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const hasMountedRef = useRef(false);
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) setValue(JSON.parse(item));
    } catch {
    } finally {
      hasMountedRef.current = true;
    }
  }, [key]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    try {
      console.log('object')
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }, [key, value]);

  const update = useCallback((updater) => {
    setValue((prev) => (typeof updater === "function" ? updater(prev) : updater));
  }, []);

  return [value, update];
}


