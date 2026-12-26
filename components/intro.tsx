import Image from 'next/image'
import React from 'react'
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaBehanceSquare, FaGithubSquare } from 'react-icons/fa';
import SectionLink from './section-link';
import SpySection from './spy-section';

const socialLinks = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dkbozkurt/en", icon: <BsLinkedin aria-hidden /> },
    { label: "GitHub", href: "https://github.com/dkbozkurt", icon: <FaGithubSquare aria-hidden className="text-[1.35rem]" /> },
    { label: "Behance", href: "https://behance.com/dkbozkurt", icon: <FaBehanceSquare aria-hidden className="text-[1.35rem]" /> },
];

export default function Intro() {
    return (
        <SpySection
            name="Home"
            id="home"
            className="mb-20 max-w-[50rem] scroll-mt-[100rem] text-center sm:mb-28"
        >
            <div className="flex items-center justify-center animate-pop-in motion-reduce:animate-none">
                {/* The grey background stands in until the photo arrives. */}
                <Image
                    src="/infoImages/DogukanProfile.jpg"
                    alt="Dogukan portrait"
                    width="192"
                    height="192"
                    quality="90"
                    priority={true}
                    className="mt-4 h-40 w-40 rounded-full border-[0.35rem] border-white bg-gray-200 object-cover shadow-xl sm:mt-0 sm:h-48 sm:w-48"
                />
            </div>

            <h1 className="my-10 px-4 text-2xl font-medium !leading-[1.5] sm:my-16 sm:text-4xl animate-rise-in motion-reduce:animate-none">
                <span className="font-bold">Hello,</span> I'm {" "}
                <span className="font-bold">Dogukan Kaan Bozkurt.</span> I'm a{" "}
                <span className="font-bold">Senior Software Engineer, Ads & Growth.</span> I build{" "}
                <span className="italic">playable ads,</span>{" "}
                <span className="italic">HTML5 games,</span> and{" "}
                <span className="italic">AI-powered marketing tools,</span> and turn{" "}
                <span className="italic">campaign data</span> into growth.
            </h1>

            <div className="flex flex-col items-center justify-center gap-2 px-4 text-lg font-medium sm:flex-row animate-rise-in [animation-delay:0.1s] motion-reduce:animate-none">
                <SectionLink
                    section="Contact"
                    className="group flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white transition hover:scale-110 hover:bg-gray-950 focus-visible:scale-110 active:scale-105 dark:bg-white/30"
                >
                    Contact me here
                    <BsArrowRight aria-hidden className="opacity-70 transition group-hover:translate-x-2" />
                </SectionLink>

                <a
                    className="group flex items-center gap-2 rounded-full bg-white px-7 py-3 transition hover:scale-110 focus-visible:scale-110 active:scale-105 borderBlack dark:bg-white/10"
                    href="/CV_DogukanKaanBozkurt.pdf"
                    download={true}
                >
                    Download CV
                    <HiDownload aria-hidden className="opacity-60 transition group-hover:translate-y-1" />
                </a>

                <div className="flex items-stretch gap-2">
                    {socialLinks.map(({ label, href, icon }) => (
                        <a
                            key={label}
                            aria-label={`${label} (opens in a new tab)`}
                            className="flex h-[3.4rem] w-[3.4rem] items-center justify-center rounded-full bg-white text-gray-700 transition hover:scale-[1.15] hover:text-gray-950 focus-visible:scale-[1.15] active:scale-105 borderBlack dark:bg-white/10 dark:text-white/70 dark:hover:text-white"
                            href={href}
                            target="_blank"
                            rel="noopener"
                        >
                            {icon}
                        </a>
                    ))}
                </div>
            </div>
        </SpySection>
    );
}
