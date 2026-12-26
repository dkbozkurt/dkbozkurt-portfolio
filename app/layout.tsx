import Header from '@/components/header'
import './globals.css'
import { Inter } from 'next/font/google'
import ActiveSectionContextProvider from '@/context/active-section-context'
import Footer from '@/components/footer'
import ThemeSwitch from '@/components/themeSwitch'

const inter = Inter({ subsets: ['latin'] })

// Runs before first paint, so dark-mode visitors never see the page flash
// light. From then on components/themeSwitch.tsx owns the `dark` class.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`

export const metadata = {
    title: 'Dogukan Kaan Bozkurt | Personal Portfolio',
    description: 'Senior Software Engineer, Ads & Growth: playable ads, HTML5 games, and AI-powered marketing tools, with 5 years of experience.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en"
            className="!scroll-smooth motion-reduce:!scroll-auto"
            // The theme script adds `dark` to this element before React hydrates.
            suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className={`${inter.className} bg-slate-50 text-gray-950 relative pt-20 sm:pt-36
        dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90`}
            >
                <div aria-hidden className="hero-glow" />

                <ActiveSectionContextProvider>
                    <Header />
                    {children}
                    <Footer />
                    <ThemeSwitch />
                </ActiveSectionContextProvider>
            </body>
        </html>
    )
}
