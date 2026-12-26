"use client";

import React from 'react';
import Link from 'next/link';
import { useActiveSectionActions } from '@/context/active-section-context';
import { links } from '@/lib/links';
import type { SectionName } from '@/lib/types';

type SectionLinkProps = Omit<React.ComponentPropsWithoutRef<typeof Link>, "href"> & {
    section: SectionName;
};

/** In-page link that moves the header highlight straight to its target. */
export default function SectionLink({ section, children, ...props }: SectionLinkProps) {
    const { selectSection } = useActiveSectionActions();
    const hash = links.find((link) => link.name === section)!.hash;

    return (
        <Link {...props} href={hash} onClick={() => selectSection(section)}>
            {children}
        </Link>
    );
}
