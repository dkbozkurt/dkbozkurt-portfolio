import React from 'react'
import SectionHeading from './section-heading'
import SpySection from './spy-section';
import Timeline from './timeline';
import { activitiesData } from '@/lib/data';

export default function Activities() {
    return (
        <SpySection
            name="Activities"
            id="activities"
            className="mb-28 w-full scroll-mt-14 sm:mb-40 sm:scroll-mt-28"
        >
            <SectionHeading>Activities</SectionHeading>
            <Timeline
                items={activitiesData.map(({ company, ...item }) => ({ ...item, organisation: company }))}
            />
        </SpySection>
    );
}
