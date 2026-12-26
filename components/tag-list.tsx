import React from "react";

/** Technology tags at the bottom of a project or certificate card. */
export default function TagList({ tags }: { tags: readonly string[] }) {
    return (
        <ul className="mt-auto flex flex-wrap gap-2 pt-4">
            {tags.map((tag) => (
                <li
                    key={tag}
                    className="rounded-full bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white dark:text-white/80"
                >
                    {tag}
                </li>
            ))}
        </ul>
    );
}
