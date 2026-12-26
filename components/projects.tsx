import React from 'react'
import SectionHeading from './section-heading'
import SpySection from './spy-section';
import { projectsData } from "@/lib/data";
import Project from "./project";

export default function Projects() {
    return (
        <SpySection
            name="Projects"
            id="projects"
            className="mb-28 scroll-mt-14 sm:scroll-mt-28"
        >
            <SectionHeading>Projects</SectionHeading>
            <div>
                {projectsData.map((project) => (
                    <Project key={project.title} {...project} />
                ))}
            </div>
        </SpySection>
    )
}
