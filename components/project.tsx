import React from "react";
import type { projectsData } from "@/lib/data";
import TagList from "./tag-list";

type ProjectProps = (typeof projectsData)[number];

export default function Project({
    title,
    date,
    description,
    tags,
}: ProjectProps) {
    return (
        <div className="reveal-scale mb-3 last:mb-6 sm:mb-8">
            {/* A minimum height, not a fixed one: with long copy the tags used
                to be pushed right up against the last line of text. */}
            <article className="flex max-w-[42rem] flex-col rounded-lg border border-black/5 bg-gray-100 px-5 pb-6 pt-4 transition-colors hover:bg-gray-200 sm:min-h-[15rem] sm:px-10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                <h3 className="text-xl font-semibold sm:text-2xl">
                    {title}
                </h3>
                <p className="text-gray-500 dark:text-white/60">
                    {date}
                </p>
                <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
                    {description}
                </p>
                <TagList tags={tags} />
            </article>
        </div>
    );
}
