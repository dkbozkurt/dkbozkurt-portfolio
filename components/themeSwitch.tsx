"use client";

import React from 'react'
import { BsMoon, BsSun } from 'react-icons/bs'

// The `dark` class on <html> is the single source of truth. The inline script
// in app/layout.tsx sets it before first paint, everything else reads it
// through Tailwind's `dark:` variants, and this button flips it. Keeping it out
// of React means a theme change doesn't re-render the page.
function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
        window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
        // Storage can be blocked. The theme still applies to this visit.
    }
}

export default function ThemeSwitch() {
    return (
        <button
            type="button"
            aria-label="Toggle dark mode"
            className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-black/5 bg-white/90 shadow-lg transition-transform hover:scale-110 active:scale-105 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14 dark:border-white/20 dark:bg-gray-950/90"
            onClick={toggleTheme}
        >
            <BsSun aria-hidden className="dark:hidden" />
            <BsMoon aria-hidden className="hidden dark:block" />
        </button>
    )
}
