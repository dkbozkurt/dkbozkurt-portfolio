import React from "react";
import type { certificatesData } from "@/lib/data";
import StaticImage from './static-image';
import TagList from "./tag-list";

type CertificateProps = (typeof certificatesData)[number];

export default function Certificate({
    title,
    company,
    date,
    tags,
    imageUrl,
}: CertificateProps) {
    return (
        <div className="reveal-scale group mb-3 last:mb-6 sm:mb-8">
            <article className="relative overflow-hidden rounded-lg border border-black/5 bg-gray-100 transition-colors hover:bg-gray-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                <div className="flex flex-col px-5 pb-6 pt-4 sm:min-h-[20rem] sm:w-[58%] sm:pl-10 sm:pr-2 sm:group-even:ml-[42%] sm:group-even:pl-8 sm:group-even:pr-6">
                    <h3 className="text-xl font-semibold sm:text-2xl">
                        {title}
                    </h3>
                    <p className="text-gray-500 dark:text-white/60">
                        {date}
                    </p>
                    <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
                        {company}
                    </p>
                    <TagList tags={tags} />
                </div>

                {/* Hidden on phones, where `loading="lazy"` also means it is
                    never downloaded. */}
                <StaticImage
                    src={imageUrl}
                    alt={`${title} certificate`}
                    quality={85}
                    sizes="452px"
                    className="absolute -right-40 top-8 hidden h-auto w-[28.25rem] rounded-t-lg bg-gray-200 shadow-2xl transition-transform sm:block
                    group-hover:-translate-x-3 group-hover:translate-y-3 group-hover:-rotate-2 group-hover:scale-[1.04]
                    group-even:-left-40 group-even:right-auto
                    group-even:group-hover:translate-x-3 group-even:group-hover:rotate-2"
                />
            </article>
        </div>
    );
}
