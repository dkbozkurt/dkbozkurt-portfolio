"use client";

import React, { Suspense, lazy, useState } from 'react';
import SectionHeading from './section-heading';
import SpySection from './spy-section';
import SubmitBtn from './submit-btn';

// Only someone who fills in the form ever sees a toast, so the library is
// fetched when the form first gets focus instead of on every page load.
const Toaster = lazy(() => import('react-hot-toast').then((mod) => ({ default: mod.Toaster })));

const fieldClasses =
    "rounded-lg bg-white transition-colors borderBlack dark:border-white/10 dark:bg-white/10 dark:text-white dark:placeholder:text-white/50";

export default function Contact() {
    const [isPending, setPending] = useState(false);
    const [isFormUsed, setFormUsed] = useState(false);

    // Posts to /api/contact instead of a Server Action so that `/` stays a
    // statically generated, CDN-cached page. See app/api/contact/route.ts.
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);

        setPending(true);
        const { default: toast } = await import('react-hot-toast');
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    senderEmail: formData.get('senderEmail'),
                    message: formData.get('message'),
                }),
            });
            const { error } = await response.json();

            if (error) {
                toast.error(error);
                return;
            }

            toast.success("Email sent successfully!");
            form.reset();
        } catch (error) {
            toast.error("Could not send the message. Please try again.");
        } finally {
            setPending(false);
        }
    };

    return (
        <>
            <SpySection
                name="Contact"
                id="contact"
                className="mb-20 w-[min(100%,38rem)] scroll-mt-14 text-center sm:mb-28 sm:scroll-mt-28"
            >
                <SectionHeading>Contact Me</SectionHeading>

                <p className="-mt-5 text-gray-700 dark:text-white/80">
                    Please contact me directly at{" "}
                    <a className="underline" href="mailto:dkaanbozkurt@gmail.com">dkaanbozkurt@gmail.com</a>
                    {" "}or through this form.
                </p>

                <form
                    className="mt-10 flex flex-col"
                    onSubmit={handleSubmit}
                    onFocus={() => setFormUsed(true)}
                >
                    <label htmlFor="senderEmail" className="sr-only">Your email</label>
                    <input
                        id="senderEmail"
                        className={`h-14 px-4 ${fieldClasses}`}
                        name="senderEmail"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={500}
                        placeholder="Your email..."
                    />
                    <label htmlFor="message" className="sr-only">Your message</label>
                    <textarea
                        id="message"
                        name="message"
                        className={`my-3 h-52 p-4 ${fieldClasses}`}
                        required
                        maxLength={1000}
                        placeholder="Your message..."
                    />

                    <SubmitBtn pending={isPending} />
                </form>
            </SpySection>

            {isFormUsed && (
                <Suspense fallback={null}>
                    <Toaster position="top-right" />
                </Suspense>
            )}
        </>
    )
}
