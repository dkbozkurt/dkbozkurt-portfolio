import React from "react";
import type { languageData } from "@/lib/data";
import StaticImage from './static-image';

type LanguageProps = typeof languageData[number];

export default function Language({
    title,
    level,
    icon,
    description,
}: LanguageProps) {
    return (
        // Three columns on phones, so the name stays centred next to the flag.
        <li className="reveal group grid h-20 grid-cols-[3rem_1fr_3rem] items-center gap-4 overflow-hidden rounded-lg bg-white px-5 borderBlack sm:flex sm:h-48 sm:w-48 sm:flex-col sm:justify-center sm:gap-3 sm:px-2 dark:bg-white/10">
            <StaticImage
                src={icon}
                alt=""
                quality={95}
                sizes="64px"
                className="w-12 rounded-md shadow-lg transition-transform group-hover:scale-110 sm:w-16 sm:rounded-xl"
            />

            <div className="text-center">
                <h3 className="text-xl font-bold leading-tight sm:text-2xl dark:text-white/80">
                    {title}
                </h3>
                <p className="text-gray-700 dark:text-white/60">
                    {level}
                </p>
                {description && (
                    <p className="mt-1 hidden text-sm text-gray-500 sm:block dark:text-white/60">
                        {description}
                    </p>
                )}
            </div>
        </li>
    );
}
