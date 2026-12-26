import React from 'react'
import { languageData } from '@/lib/data'
import SectionHeading from './section-heading';
import SpySection from './spy-section';
import Language from './language';

export default function Languages() {
    return (
        <SpySection
            name="Languages"
            id="languages"
            className="mb-28 w-full max-w-[24rem] scroll-mt-14 sm:w-auto sm:max-w-none sm:scroll-mt-28"
        >
            <SectionHeading>Languages</SectionHeading>

            <ul className="grid gap-2 text-lg text-gray-800 sm:grid-cols-2 sm:gap-8">
                {languageData.map((language) => (
                    <Language key={language.title} {...language} />
                ))}
            </ul>
        </SpySection>
    );
}
