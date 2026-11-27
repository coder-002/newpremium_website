"use client";

import { useEffect, useRef } from "react";
import { initAppSlider, initFaq, initFeatureTabs, initHeroSlider } from "./effects";

/** Mount at the end of a page: wires sliders, FAQ, and tabs within that page. */
export default function PageEffects() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const page = marker.current?.closest<HTMLElement>(".page");
    if (!page) return;
    const cleanups = [
      initHeroSlider(page),
      initAppSlider(page),
      initFaq(page),
      initFeatureTabs(page),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <span ref={marker} hidden />;
}
