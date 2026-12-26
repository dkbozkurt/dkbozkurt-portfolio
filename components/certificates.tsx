import React from 'react'
import SectionHeading from './section-heading'
import SpySection from './spy-section';
import { certificatesData } from "@/lib/data";
import Certificate from "./certificate";

export default function Certificates() {
    return (
        <SpySection
            name="Certificates"
            id="certificates"
            className="mb-28 w-full max-w-[42rem] scroll-mt-14 sm:scroll-mt-28"
        >
            <SectionHeading>Certificates</SectionHeading>
            <div>
                {certificatesData.map((certificate) => (
                    <Certificate key={certificate.title} {...certificate} />
                ))}
            </div>
        </SpySection>
    )
}
