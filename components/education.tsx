import React from 'react'
import SectionHeading from './section-heading'
import SpySection from './spy-section';
import Timeline from './timeline';
import { educationData } from '@/lib/data';

export default function Education() {
    return (
        <SpySection
            name="Education"
            id="education"
            className="mb-28 w-full scroll-mt-14 sm:mb-40 sm:scroll-mt-28"
        >
            <SectionHeading>Education</SectionHeading>
            <Timeline
                items={educationData.map(({ university, ...item }) => ({ ...item, organisation: university }))}
            />
        </SpySection>
    )
}
