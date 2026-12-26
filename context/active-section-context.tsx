"use client";

import type { SectionName } from '@/lib/types';
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

// Hard ceiling for the post-click lock, used as a fallback in browsers without
// the `scrollend` event and for clicks that don't cause any scrolling.
const MAX_CLICK_LOCK_MS = 2000;

type ActiveSectionActions = {
    /** Highlights a section because the visitor clicked a link to it. */
    selectSection: (name: SectionName) => void;
    /** Called by the scroll-spy whenever a section reaches the detection line. */
    reportSectionInView: (name: SectionName) => void;
};

// Two contexts on purpose. Every section needs the actions, but only the header
// needs the value. With a single context each highlight change re-rendered all
// sections, the whole playables grid included, in the middle of a scroll.
const ActiveSectionContext = createContext<SectionName>('Home');
const ActiveSectionActionsContext = createContext<ActiveSectionActions | null>(null);

export default function ActiveSectionContextProvider({ children }: { children: React.ReactNode }) {
    const [activeSection, setActiveSection] = useState<SectionName>('Home');
    const sectionInView = useRef<SectionName>('Home');
    // Set while a click-initiated smooth scroll is running, so the sections we
    // scroll *past* don't steal the highlight from the one we're heading to.
    const cancelLock = useRef<(() => void) | null>(null);

    // Stable for the lifetime of the page: nothing here reads React state.
    const actions = useMemo<ActiveSectionActions>(() => ({
        selectSection(name) {
            cancelLock.current?.();
            setActiveSection(name);

            const cancel = () => {
                window.removeEventListener('scrollend', release);
                window.clearTimeout(fallback);
                cancelLock.current = null;
            };
            // Once the scroll settles, whatever is on screen owns the highlight.
            const release = () => {
                cancel();
                setActiveSection(sectionInView.current);
            };
            window.addEventListener('scrollend', release);
            const fallback = window.setTimeout(release, MAX_CLICK_LOCK_MS);
            cancelLock.current = cancel;
        },
        reportSectionInView(name) {
            sectionInView.current = name;
            if (!cancelLock.current) setActiveSection(name);
        },
    }), []);

    useEffect(() => () => cancelLock.current?.(), []);

    return (
        <ActiveSectionActionsContext.Provider value={actions}>
            <ActiveSectionContext.Provider value={activeSection}>
                {children}
            </ActiveSectionContext.Provider>
        </ActiveSectionActionsContext.Provider>
    );
}

export function useActiveSection() {
    return useContext(ActiveSectionContext);
}

export function useActiveSectionActions() {
    const actions = useContext(ActiveSectionActionsContext);

    if (actions === null) {
        throw new Error(
            "useActiveSectionActions must be used within an ActiveSectionContextProvider"
        );
    }

    return actions;
}
