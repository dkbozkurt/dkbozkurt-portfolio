import { useActiveSectionActions } from "@/context/active-section-context";
import { useEffect, useRef } from "react";
import type { SectionName } from "./types";

/**
 * Scroll-spy for the header nav.
 *
 * We deliberately do NOT use a visibility ratio (`threshold`) here.
 * `intersectionRatio` is capped at `viewportHeight / sectionHeight`, so any
 * section taller than the viewport can never reach a 0.5/0.75 threshold and
 * would never light up in the header. The Playable Ads section alone is
 * ~10.000px tall on a 720px viewport, so its max possible ratio is 0.07.
 *
 * Instead we collapse the observer root down to a thin horizontal line near
 * the top third of the viewport via `rootMargin`, and mark whichever section
 * crosses that line as active. That behaves identically for short and for
 * very tall sections.
 */

// Zero-height detection line at ~35% of the viewport height.
// Order: top / right / bottom / left.
const SPY_LINE_ROOT_MARGIN = "-35% 0px -65% 0px";

export function useSectionInView(sectionName: SectionName) {
    const ref = useRef<HTMLElement>(null);
    const { reportSectionInView } = useActiveSectionActions();

    // Reports straight to the provider rather than through component state, so
    // crossing the line never re-renders the section itself.
    useEffect(() => {
        const section = ref.current;
        if (!section || typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[entries.length - 1].isIntersecting) reportSectionInView(sectionName);
            },
            // A zero-height root can never be "x% visible", so this stays 0.
            { threshold: 0, rootMargin: SPY_LINE_ROOT_MARGIN },
        );
        observer.observe(section);
        return () => observer.disconnect();
    }, [sectionName, reportSectionInView]);

    return { ref };
}
