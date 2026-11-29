"use client";

import React, { useEffect, useState } from "react";

const SAKUGA_SCRIPTS = [
  "/sakuga-vfx/button.js",
  "/sakuga-vfx/toggle.js",
  "/sakuga-vfx/progress.js",
  "/sakuga-vfx/rating.js",
  "/sakuga-vfx/tabs.js",
];

export function SakugaProvider({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let count = 0;
    const total = SAKUGA_SCRIPTS.length;

    SAKUGA_SCRIPTS.forEach((src) => {
      // Avoid duplicate script insertion
      if (document.querySelector(`script[src="${src}"]`)) {
        count++;
        if (count === total) setLoaded(true);
        return;
      }

      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => {
        count++;
        if (count === total) {
          setLoaded(true);
        }
      };
      document.body.appendChild(script);
    });
  }, []);

  return <>{children}</>;
}
