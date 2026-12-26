import React from "react";
import type { StaticImageData } from "next/image";
import SectionHeading from "./section-heading";
import SpySection from "./spy-section";
import { skillsData, softSkillsData } from "@/lib/data";

// Logos drawn in black or near-black. On the dark theme they get their lightness flipped
// (hue kept), otherwise they disappear into the card.
const DARK_LOGOS = new Set([".Net", "Express.js", "MySQL", "Unity", "ThreeJS"]);

function SkillIcon({ src, name }: { src: StaticImageData; name: string }) {
    return (
        // A plain <img>: these are 40px icons that Next's optimizer would pass
        // through untouched, so next/image would only add ~40 components to
        // hydrate. The fixed size keeps the grid still while they load.
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src.src}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            className={`h-10 w-10 object-contain ${DARK_LOGOS.has(name) ? "dark:[filter:invert(1)_hue-rotate(180deg)]" : ""}`}
        />
    );
}

export default function Skills() {
    return (
        <SpySection
            name="Skills"
            id="skills"
            className="mb-28 max-w-[53rem] scroll-mt-14 text-center sm:mb-40 sm:scroll-mt-28"
        >
            <SectionHeading>Skills</SectionHeading>

            <h3 className="mb-4 text-lg text-gray-800 dark:text-white/60">- Technical Skills -</h3>

            {/* Loop through each skill group */}
            {skillsData.map((skillGroup, groupIndex) => (
                <ul key={groupIndex} className="mb-4 flex flex-wrap justify-center gap-2 text-gray-800 sm:mb-6">
                    {skillGroup.map((skill, index) => (
                        <li
                            key={skill.name}
                            style={{ "--reveal-index": index } as React.CSSProperties}
                            className="reveal flex w-24 flex-col items-center justify-start gap-2 rounded-xl bg-white px-2 py-3 borderBlack dark:bg-white/10 dark:text-white/80"
                        >
                            <SkillIcon src={skill.icon} name={skill.name} />
                            <span className="text-center text-sm leading-tight">{skill.name}</span>
                        </li>
                    ))}
                </ul>
            ))}

            <h3 className="mb-4 mt-16 text-lg text-gray-800 dark:text-white/60">- Soft Skills -</h3>

            <ul className="flex flex-wrap justify-center gap-2 text-gray-800 sm:text-lg">
                {softSkillsData.map((skill) => (
                    <li
                        key={skill}
                        className="reveal rounded-xl bg-white px-4 py-2 borderBlack sm:px-5 sm:py-3 dark:bg-white/10 dark:text-white/80"
                    >
                        {skill}
                    </li>
                ))}
            </ul>
        </SpySection>
    );
}
