"use client";

import React from 'react';
import { useSectionInView } from '@/lib/hooks';
import type { SectionName } from '@/lib/types';

type SpySectionProps = React.ComponentPropsWithoutRef<"section"> & {
    name: SectionName;
};

/**
 * A page section that lights up its header link while it is on screen.
 *
 * This is the only part of a content section that needs the browser. Its
 * children are passed through, so they can stay Server Components.
 */
export default function SpySection({ name, children, ...props }: SpySectionProps) {
    const { ref } = useSectionInView(name);

    return (
        <section ref={ref} {...props}>
            {children}
        </section>
    );
}
