"use client";

import React, { useEffect, useRef } from 'react'
import clsx from "clsx";
import { links } from "@/lib/links";
import { useActiveSection } from '@/context/active-section-context';
import SectionLink from './section-link';

export default function Header() {
    const activeSection = useActiveSection();
    const listRef = useRef<HTMLUListElement>(null);
    const pillRef = useRef<HTMLSpanElement>(null);

    // Slides the highlight under the active link. The pill is moved by hand
    // instead of through state so it costs one style write, and the list is
    // observed because its links move when it re-wraps or the font swaps in.
    useEffect(() => {
        const list = listRef.current;
        const pill = pillRef.current;
        const item = list?.querySelector<HTMLElement>(`[data-section="${activeSection}"]`);
        if (!list || !pill || !item) return;

        const placePill = () => {
            pill.style.width = `${item.offsetWidth}px`;
            pill.style.height = `${item.offsetHeight}px`;
            pill.style.transform = `translate(${item.offsetLeft}px, ${item.offsetTop}px)`;
            pill.style.opacity = '1';
        };
        placePill();

        // On phones the links are a single scrolling row: keep the active one
        // in the middle of it.
        list.scrollTo({
            left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });

        const observer = new ResizeObserver(placePill);
        observer.observe(list);
        observer.observe(item);
        return () => observer.disconnect();
    }, [activeSection]);

    return (
        <header className="relative z-[999]">
            <nav
                aria-label="Page sections"
                className="fixed inset-x-0 top-0 mx-auto border-b border-white/40 bg-white/80 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] animate-drop-in motion-reduce:animate-none
                sm:top-6 sm:w-[36rem] sm:rounded-[2.625rem] sm:border sm:px-2 sm:py-1
                lg:w-fit lg:rounded-full
                dark:border-black/40 dark:bg-gray-950/75"
            >
                <ul
                    ref={listRef}
                    className="relative isolate flex items-center overflow-x-auto px-3 py-2 text-[0.9rem] font-medium text-gray-600 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                    max-sm:[mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-1.25rem),transparent)]
                    sm:flex-wrap sm:justify-center sm:overflow-visible sm:p-0
                    lg:flex-nowrap lg:py-1 xl:gap-2 2xl:gap-6
                    dark:text-gray-400"
                >
                    {/* The active-section highlight. */}
                    <span
                        ref={pillRef}
                        aria-hidden
                        className="absolute left-0 top-0 -z-10 rounded-full bg-gray-200/70 opacity-0 transition-[transform,width,height,opacity] duration-300 ease-out motion-reduce:transition-none dark:bg-gray-800"
                    />

                    {links.map(({ name }) => (
                        <li key={name} data-section={name} className="shrink-0">
                            <SectionLink
                                section={name}
                                aria-current={activeSection === name ? "true" : undefined}
                                className={clsx(
                                    "block whitespace-nowrap rounded-full px-3 py-2 transition-colors hover:text-gray-950 lg:px-2.5 xl:px-3 dark:hover:text-gray-200",
                                    activeSection === name && "text-gray-950 dark:text-gray-100",
                                )}
                            >
                                {name}
                            </SectionLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
