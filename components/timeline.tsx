import React from 'react';

type TimelineItem = {
    title: string;
    /** Company or university. */
    organisation: string;
    location: string;
    date: string;
    description: readonly string[];
    icon: React.ReactNode;
};

/**
 * Alternating two-column timeline from `lg` up, single column below.
 *
 * Nothing in here is `position: relative` except the <li>: the date and the
 * arrow are positioned against it, which is what lets the date sit inside the
 * card on small screens and on the opposite side of the line on large ones.
 */
export default function Timeline({ items }: { items: readonly TimelineItem[] }) {
    return (
        <ol className="relative mx-auto w-full max-w-[70rem] before:absolute before:inset-y-0 before:left-5 before:w-1 before:-translate-x-1/2 before:rounded-full before:bg-gray-200 lg:before:left-1/2 dark:before:bg-white/20">
            {items.map((item) => (
                <li
                    key={`${item.organisation}-${item.date}`}
                    className="reveal group relative mb-8 pl-14 last:mb-0 lg:mb-12 lg:pl-0"
                >
                    <div className="absolute left-0 top-4 z-10 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-4 ring-white lg:left-1/2 lg:h-14 lg:w-14 lg:-translate-x-1/2 dark:ring-gray-700 [&_img]:h-full [&_img]:w-full">
                        {item.icon}
                    </div>

                    {/* Arrow from the card towards the line. */}
                    <span
                        aria-hidden
                        className="absolute left-12 top-7 border-y-8 border-r-8 border-y-transparent border-r-gray-300 lg:left-[44%] lg:top-9 lg:border-l-8 lg:border-r-0 lg:border-l-gray-300 lg:group-even:left-auto lg:group-even:right-[44%] lg:group-even:border-l-0 lg:group-even:border-r-8 dark:border-r-white/30 lg:dark:border-l-white/30"
                    />

                    <article className="rounded-lg border border-black/5 bg-gray-100 p-5 text-left lg:w-[44%] lg:p-6 lg:group-even:ml-auto dark:border-white/10 dark:bg-white/5">
                        <h3 className="text-lg font-semibold capitalize leading-snug">
                            {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-gray-700 dark:text-white/70">
                            {item.organisation} <span aria-hidden>&#8226;</span> {item.location}
                        </p>
                        <ul className="ml-5 mt-2 list-disc space-y-1 text-gray-700 dark:text-white/75">
                            {item.description.map((line) => (
                                <li key={line}>{line}</li>
                            ))}
                        </ul>
                        <p className="mt-3 text-sm font-medium text-gray-500 lg:absolute lg:left-[calc(50%+3rem)] lg:top-8 lg:mt-0 lg:text-base lg:text-gray-700 lg:group-even:left-auto lg:group-even:right-[calc(50%+3rem)] dark:text-white/60 lg:dark:text-white/80">
                            {item.date}
                        </p>
                    </article>
                </li>
            ))}
        </ol>
    );
}
